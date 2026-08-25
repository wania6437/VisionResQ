import os
from django.conf import settings
from django.db import transaction
from django.http import JsonResponse
from django.utils import timezone
from rest_framework import status, viewsets
from rest_framework.decorators import action, api_view, parser_classes
from rest_framework.parsers import JSONParser, MultiPartParser, FormParser
from rest_framework.response import Response

from .ai_service import (
    GeminiServiceError, analyze_image, conflict_analysis,
    priority_reason, mission_plan, report_summary
)
from .models import (
    Imagery, FieldObservation, Conflict, Zone, Infrastructure,
    Resource, Mission, Communication, AuditEvent, Report
)
from .serializers import (
    ImagerySerializer, FieldObservationSerializer, ConflictSerializer,
    ZoneSerializer, InfrastructureSerializer, ResourceSerializer,
    MissionSerializer, CommunicationSerializer, AuditEventSerializer,
    ReportSerializer
)
from .utils import audit, calculate_priority, haversine_km


@api_view(["GET"])
def health(request):
    return Response({
        "status": "ok",
        "service": "VisionResQ Backend",
        "database": "postgresql",
        "gemini_configured": bool(settings.GEMINI_API_KEY),
        "gemini_model": settings.GEMINI_MODEL,
    })


class ImageryViewSet(viewsets.ModelViewSet):
    queryset = Imagery.objects.all().order_by("-created_at")
    serializer_class = ImagerySerializer
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    @action(detail=False, methods=["post"], url_path="analyze")
    def analyze(self, request):
        uploaded = request.FILES.get("image")
        if not uploaded:
            return Response({"detail": "image file is required."}, status=400)

        allowed = {"image/jpeg", "image/png", "image/webp", "image/gif"}
        if uploaded.content_type not in allowed:
            return Response({"detail": "Only JPEG, PNG, WEBP or GIF images are supported."}, status=400)

        max_bytes = settings.MAX_IMAGE_SIZE_MB * 1024 * 1024
        if uploaded.size > max_bytes:
            return Response({"detail": f"Image must be <= {settings.MAX_IMAGE_SIZE_MB} MB."}, status=400)

        imagery = Imagery.objects.create(
            image=uploaded,
            title=request.data.get("title", ""),
            incident_id=request.data.get("incident_id", ""),
            latitude=_float_or_none(request.data.get("latitude")),
            longitude=_float_or_none(request.data.get("longitude")),
            notes=request.data.get("notes", ""),
            ai_status="processing",
        )

        try:
            data, raw = analyze_image(imagery.image.path, imagery.notes)
            imagery.ai_status = "completed"
            imagery.ai_summary = str(data.get("summary", ""))
            imagery.ai_damage_level = str(data.get("damage_level", "unknown"))
            imagery.ai_confidence = _safe_float(data.get("confidence"))
            imagery.ai_findings = data.get("findings", [])
            imagery.ai_evidence = data.get("evidence", [])
            imagery.affected_objects = data.get("affected_objects", [])
            imagery.ai_model = settings.GEMINI_MODEL
            imagery.ai_raw_response = raw
            imagery.save()

            audit(
                "ai_damage_analysis",
                "Imagery",
                imagery.id,
                actor="Gemini",
                details={"model": settings.GEMINI_MODEL, "damage_level": imagery.ai_damage_level},
            )
            return Response(ImagerySerializer(imagery, context={"request": request}).data, status=201)

        except GeminiServiceError as exc:
            imagery.ai_status = "failed"
            imagery.ai_model = settings.GEMINI_MODEL
            imagery.ai_raw_response = str(exc)
            imagery.save(update_fields=["ai_status", "ai_model", "ai_raw_response", "updated_at"])
            return Response(
                {"detail": str(exc), "image_id": str(imagery.id)},
                status=status.HTTP_502_BAD_GATEWAY,
            )

    @action(detail=True, methods=["post"])
    def verify(self, request, pk=None):
        imagery = self.get_object()
        verification_status = request.data.get("status")
        allowed = {"approved", "rejected", "corrected"}
        if verification_status not in allowed:
            return Response({"detail": "status must be approved, rejected or corrected."}, status=400)

        imagery.verification_status = verification_status
        imagery.verified_damage_level = request.data.get(
            "verified_damage_level", imagery.ai_damage_level
        )
        imagery.verified_summary = request.data.get(
            "verified_summary", imagery.ai_summary
        )
        imagery.verified_by = request.data.get("reviewer", "human_responder")
        imagery.verified_at = timezone.now()
        imagery.save()

        audit(
            "human_verification",
            "Imagery",
            imagery.id,
            actor=imagery.verified_by,
            details={"status": verification_status},
        )
        return Response(ImagerySerializer(imagery, context={"request": request}).data)


class FieldObservationViewSet(viewsets.ModelViewSet):
    queryset = FieldObservation.objects.all().order_by("-created_at")
    serializer_class = FieldObservationSerializer


class ConflictViewSet(viewsets.ModelViewSet):
    queryset = Conflict.objects.all().order_by("-created_at")
    serializer_class = ConflictSerializer

    @action(detail=False, methods=["post"], url_path="detect")
    def detect(self, request):
        try:
            imagery = Imagery.objects.get(pk=request.data["analysis_id"])
            observation = FieldObservation.objects.get(pk=request.data["field_observation_id"])
        except (KeyError, Imagery.DoesNotExist, FieldObservation.DoesNotExist):
            return Response({"detail": "Valid analysis_id and field_observation_id are required."}, status=400)

        ai_claim = (
            f"Damage level: {imagery.ai_damage_level}. "
            f"Summary: {imagery.ai_summary}. "
            f"Findings: {imagery.ai_findings}. "
            f"Accessibility: {imagery.ai_evidence}"
        )
        field_claim = (
            f"Observation: {observation.observation}. "
            f"Road open: {observation.road_open}. "
            f"Severity: {observation.severity}."
        )

        try:
            result = conflict_analysis(ai_claim, field_claim)
        except GeminiServiceError as exc:
            return Response({"detail": str(exc)}, status=502)

        if not result.get("is_conflict", False):
            return Response({"conflict": False, "analysis": result})

        conflict = Conflict.objects.create(
            imagery=imagery,
            field_observation=observation,
            conflict_type=result.get("conflict_type", "ai_field_disagreement"),
            description=result.get("description", ""),
            ai_claim=ai_claim,
            field_claim=field_claim,
            severity=result.get("severity", "medium"),
            status="open",
            ai_resolution=result.get("recommended_action", ""),
        )
        audit("conflict_detected", "Conflict", conflict.id, actor="Gemini")
        return Response({
            "conflict": True,
            "analysis": result,
            "record": ConflictSerializer(conflict).data,
        }, status=201)


class ZoneViewSet(viewsets.ModelViewSet):
    queryset = Zone.objects.all().order_by("-priority_score")
    serializer_class = ZoneSerializer


class InfrastructureViewSet(viewsets.ModelViewSet):
    queryset = Infrastructure.objects.all().order_by("name")
    serializer_class = InfrastructureSerializer


class ResourceViewSet(viewsets.ModelViewSet):
    queryset = Resource.objects.all().order_by("-available", "name")
    serializer_class = ResourceSerializer


class MissionViewSet(viewsets.ModelViewSet):
    queryset = Mission.objects.select_related("resource", "zone", "destination").all().order_by("mission_order")
    serializer_class = MissionSerializer


class CommunicationViewSet(viewsets.ModelViewSet):
    queryset = Communication.objects.all().order_by("-created_at")
    serializer_class = CommunicationSerializer


class AuditEventViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = AuditEvent.objects.all().order_by("-created_at")
    serializer_class = AuditEventSerializer


class ReportViewSet(viewsets.ModelViewSet):
    queryset = Report.objects.all().order_by("-created_at")
    serializer_class = ReportSerializer


@api_view(["POST"])
def recalculate_priority(request):
    zones = list(Zone.objects.all())
    for zone in zones:
        score, level, reason = calculate_priority(zone)
        zone.priority_score = score
        zone.priority_level = level
        zone.priority_reason = reason
        zone.save(update_fields=["priority_score", "priority_level", "priority_reason", "updated_at"])

    ordered = sorted(zones, key=lambda z: z.priority_score, reverse=True)
    payload = [
        {
            "id": str(z.id),
            "name": z.name,
            "priority_score": z.priority_score,
            "priority_level": z.priority_level,
            "reason": z.priority_reason,
        }
        for z in ordered
    ]

    ai_explanation = None
    if payload and settings.GEMINI_API_KEY:
        try:
            ai_explanation = priority_reason(payload)
        except GeminiServiceError as exc:
            ai_explanation = {"error": str(exc)}

    audit("priority_recalculated", "Zone", "bulk", actor="system")
    return Response({"zones": payload, "ai_explanation": ai_explanation})


@api_view(["GET"])
def priority_zones(request):
    zones = Zone.objects.all().order_by("-priority_score")
    return Response(ZoneSerializer(zones, many=True).data)


@api_view(["POST"])
def plan_missions(request):
    Resource.objects.filter(available=False).count()  # forces a valid DB query early

    resources = list(Resource.objects.filter(available=True))
    zones = list(Zone.objects.exclude(priority_level="low").order_by("-priority_score"))

    if not resources:
        return Response({"detail": "No available resources."}, status=400)
    if not zones:
        return Response({"detail": "No priority zones found. Recalculate priority first."}, status=400)

    resource_data = [
        {
            "id": str(r.id),
            "name": r.name,
            "type": r.resource_type,
            "capabilities": r.capabilities,
            "latitude": r.latitude,
            "longitude": r.longitude,
        }
        for r in resources
    ]
    zone_data = [
        {
            "id": str(z.id),
            "name": z.name,
            "priority_score": z.priority_score,
            "severity": z.severity,
            "population": z.affected_population,
            "vulnerability": z.vulnerability,
            "accessibility": z.accessibility,
            "latitude": z.latitude,
            "longitude": z.longitude,
        }
        for z in zones
    ]

    assignments = None
    if settings.GEMINI_API_KEY:
        try:
            assignments = mission_plan(resource_data, zone_data)
        except GeminiServiceError:
            assignments = None

    if not assignments or not assignments.get("assignments"):
        assignments = {"assignments": [], "overall_reasoning": "Deterministic fallback planner used."}
        used = set()
        for idx, zone in enumerate(zones, start=1):
            best = None
            best_score = float("inf")
            for resource in resources:
                if resource.id in used:
                    continue
                distance = haversine_km(
                    resource.latitude, resource.longitude,
                    zone.latitude, zone.longitude
                )
                if distance < best_score:
                    best_score = distance
                    best = resource
            if best:
                used.add(best.id)
                assignments["assignments"].append({
                    "resource_id": str(best.id),
                    "zone_id": str(zone.id),
                    "priority_order": idx,
                    "eta_minutes": int(max(5, best_score * 3)),
                    "reason": f"Assigned to high-priority zone {zone.name}; estimated distance {best_score:.1f} km.",
                })

    Mission.objects.all().delete()
    created = []
    for item in assignments.get("assignments", []):
        try:
            resource = Resource.objects.get(pk=item["resource_id"])
            zone = Zone.objects.get(pk=item["zone_id"])
        except (Resource.DoesNotExist, Zone.DoesNotExist, KeyError):
            continue

        destination = Infrastructure.objects.filter(
            operational=True,
            facility_type__in=["hospital", "shelter"]
        ).order_by("id").first()

        mission = Mission.objects.create(
            resource=resource,
            zone=zone,
            destination=destination,
            mission_order=int(item.get("priority_order", len(created) + 1)),
            eta_minutes=int(item.get("eta_minutes", 0)),
            route_summary="Use the frontend map/router to display the live feasible route.",
            reason=item.get("reason", ""),
            status="planned",
        )
        created.append(mission)

    audit("mission_plan_generated", "Mission", "bulk", actor="system")
    return Response({
        "missions": MissionSerializer(created, many=True).data,
        "overall_reasoning": assignments.get("overall_reasoning", ""),
    }, status=201)


@api_view(["POST"])
def generate_report(request):
    report_type = request.data.get("report_type", "priority_response")
    zones = list(Zone.objects.order_by("-priority_score")[:20])
    conflicts = list(Conflict.objects.filter(status="open")[:20])
    missions = list(Mission.objects.order_by("mission_order")[:50])

    payload = {
        "report_type": report_type,
        "zones": [
            {
                "id": str(z.id), "name": z.name,
                "priority": z.priority_level, "score": z.priority_score,
                "reason": z.priority_reason,
            } for z in zones
        ],
        "open_conflicts": [
            {"id": str(c.id), "severity": c.severity, "description": c.description}
            for c in conflicts
        ],
        "missions": [
            {
                "resource": m.resource.name, "zone": m.zone.name,
                "eta_minutes": m.eta_minutes, "status": m.status
            } for m in missions
        ],
    }

    try:
        result = report_summary(payload)
    except GeminiServiceError as exc:
        result = {
            "title": "VisionResQ Operational Report",
            "summary": "AI report generation failed; the structured data remains available.",
            "key_findings": [str(exc)],
            "priority_actions": [z["name"] for z in payload["zones"][:5]],
            "verification_notes": ["Review all open conflicts before operational action."],
        }

    report = Report.objects.create(
        report_type=report_type,
        title=result.get("title", "VisionResQ Operational Report"),
        summary=result.get("summary", ""),
        data={**payload, "ai": result},
        ai_generated=True,
    )
    audit("report_generated", "Report", report.id, actor="system")
    return Response(ReportSerializer(report).data, status=201)


@api_view(["GET"])
def dashboard_summary(request):
    return Response({
        "imagery": {
            "total": Imagery.objects.count(),
            "pending_verification": Imagery.objects.filter(verification_status="pending").count(),
            "verified": Imagery.objects.exclude(verification_status="pending").count(),
            "ai_failed": Imagery.objects.filter(ai_status="failed").count(),
        },
        "conflicts": {
            "open": Conflict.objects.filter(status="open").count(),
            "resolved": Conflict.objects.filter(status="resolved").count(),
        },
        "zones": {
            "total": Zone.objects.count(),
            "critical": Zone.objects.filter(priority_level="critical").count(),
            "high": Zone.objects.filter(priority_level="high").count(),
            "medium": Zone.objects.filter(priority_level="medium").count(),
            "low": Zone.objects.filter(priority_level="low").count(),
        },
        "resources": {
            "total": Resource.objects.count(),
            "available": Resource.objects.filter(available=True).count(),
        },
        "missions": {
            "planned": Mission.objects.filter(status="planned").count(),
            "active": Mission.objects.filter(status="active").count(),
            "completed": Mission.objects.filter(status="completed").count(),
        },
        "infrastructure": {
            "total": Infrastructure.objects.count(),
            "operational": Infrastructure.objects.filter(operational=True).count(),
        },
    })


@api_view(["POST"])
def resolve_conflict(request, pk):
    try:
        conflict = Conflict.objects.get(pk=pk)
    except Conflict.DoesNotExist:
        return Response({"detail": "Conflict not found."}, status=404)

    conflict.status = request.data.get("status", "resolved")
    conflict.resolved_by = request.data.get("resolved_by", "human_responder")
    conflict.ai_resolution = request.data.get("resolution", conflict.ai_resolution)
    conflict.resolved_at = timezone.now()
    conflict.save()
    audit("conflict_resolved", "Conflict", conflict.id, actor=conflict.resolved_by)
    return Response(ConflictSerializer(conflict).data)


def _float_or_none(value):
    if value in (None, ""):
        return None
    try:
        return float(value)
    except (TypeError, ValueError):
        return None


def _safe_float(value):
    try:
        value = float(value)
        return max(0.0, min(1.0, value))
    except (TypeError, ValueError):
        return 0.0
