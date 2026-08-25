from rest_framework import serializers
from .models import (
    Imagery, FieldObservation, Conflict, Zone, Infrastructure,
    Resource, Mission, Communication, AuditEvent, Report
)


class ImagerySerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = Imagery
        fields = "__all__"
        read_only_fields = [
            "id", "created_at", "updated_at", "ai_status", "ai_summary",
            "ai_damage_level", "ai_confidence", "ai_findings", "ai_evidence",
            "ai_model", "ai_raw_response", "verification_status",
            "verified_at", "image_url"
        ]

    def get_image_url(self, obj):
        request = self.context.get("request")
        if not obj.image:
            return None
        url = obj.image.url
        return request.build_absolute_uri(url) if request else url


class FieldObservationSerializer(serializers.ModelSerializer):
    class Meta:
        model = FieldObservation
        fields = "__all__"
        read_only_fields = ["id", "created_at", "updated_at"]


class ConflictSerializer(serializers.ModelSerializer):
    class Meta:
        model = Conflict
        fields = "__all__"
        read_only_fields = ["id", "created_at", "updated_at"]


class ZoneSerializer(serializers.ModelSerializer):
    class Meta:
        model = Zone
        fields = "__all__"
        read_only_fields = ["id", "created_at", "updated_at", "priority_score", "priority_level", "priority_reason"]


class InfrastructureSerializer(serializers.ModelSerializer):
    class Meta:
        model = Infrastructure
        fields = "__all__"
        read_only_fields = ["id", "created_at", "updated_at"]


class ResourceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Resource
        fields = "__all__"
        read_only_fields = ["id", "created_at", "updated_at"]


class MissionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Mission
        fields = "__all__"
        read_only_fields = ["id", "created_at", "updated_at"]


class CommunicationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Communication
        fields = "__all__"
        read_only_fields = ["id", "created_at", "updated_at"]


class AuditEventSerializer(serializers.ModelSerializer):
    class Meta:
        model = AuditEvent
        fields = "__all__"
        read_only_fields = ["id", "created_at", "updated_at"]


class ReportSerializer(serializers.ModelSerializer):
    class Meta:
        model = Report
        fields = "__all__"
        read_only_fields = ["id", "created_at", "updated_at"]
