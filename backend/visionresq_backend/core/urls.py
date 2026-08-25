from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import (
    health,
    ImageryViewSet, FieldObservationViewSet, ConflictViewSet,
    ZoneViewSet, InfrastructureViewSet, ResourceViewSet,
    MissionViewSet, CommunicationViewSet, AuditEventViewSet,
    ReportViewSet,
    recalculate_priority, priority_zones, plan_missions,
    generate_report, dashboard_summary, resolve_conflict,
)

router = DefaultRouter()
router.register("imagery", ImageryViewSet, basename="imagery")
router.register("field-observations", FieldObservationViewSet, basename="field-observations")
router.register("conflicts", ConflictViewSet, basename="conflicts")
router.register("zones", ZoneViewSet, basename="zones")
router.register("infrastructure", InfrastructureViewSet, basename="infrastructure")
router.register("resources", ResourceViewSet, basename="resources")
router.register("missions", MissionViewSet, basename="missions")
router.register("communications", CommunicationViewSet, basename="communications")
router.register("audit", AuditEventViewSet, basename="audit")
router.register("reports", ReportViewSet, basename="reports")

urlpatterns = [
    path("health/", health),
    path("dashboard/summary/", dashboard_summary),
    path("priority/recalculate/", recalculate_priority),
    path("priority/zones/", priority_zones),
    path("missions/plan/", plan_missions),
    path("reports/generate/", generate_report),
    path("conflicts/<uuid:pk>/resolve/", resolve_conflict),
    path("", include(router.urls)),
]
