import uuid
from django.db import models


class TimeStampedModel(models.Model):
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True


class Imagery(TimeStampedModel):
    class VerificationStatus(models.TextChoices):
        PENDING = "pending", "Pending"
        APPROVED = "approved", "Approved"
        REJECTED = "rejected", "Rejected"
        CORRECTED = "corrected", "Corrected"

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    image = models.ImageField(upload_to="disaster_imagery/%Y/%m/")
    title = models.CharField(max_length=200, blank=True)
    incident_id = models.CharField(max_length=100, blank=True, db_index=True)
    latitude = models.FloatField(null=True, blank=True)
    longitude = models.FloatField(null=True, blank=True)
    notes = models.TextField(blank=True)

    ai_status = models.CharField(max_length=30, default="pending")
    ai_summary = models.TextField(blank=True)
    ai_damage_level = models.CharField(max_length=30, blank=True)
    ai_confidence = models.FloatField(null=True, blank=True)
    ai_findings = models.JSONField(default=list, blank=True)
    ai_evidence = models.JSONField(default=list, blank=True)
    affected_objects = models.JSONField(default=list, blank=True)
    ai_model = models.CharField(max_length=100, blank=True)
    ai_raw_response = models.TextField(blank=True)

    verification_status = models.CharField(
        max_length=20, choices=VerificationStatus.choices, default=VerificationStatus.PENDING
    )
    verified_damage_level = models.CharField(max_length=30, blank=True)
    verified_summary = models.TextField(blank=True)
    verified_by = models.CharField(max_length=120, blank=True)
    verified_at = models.DateTimeField(null=True, blank=True)


class FieldObservation(TimeStampedModel):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    zone = models.ForeignKey("Zone", null=True, blank=True, on_delete=models.SET_NULL, related_name="field_observations")
    imagery = models.ForeignKey(Imagery, null=True, blank=True, on_delete=models.SET_NULL, related_name="field_observations")
    observer = models.CharField(max_length=120, blank=True)
    observation = models.TextField()
    status = models.CharField(max_length=50, default="reported")
    road_open = models.BooleanField(null=True, blank=True)
    severity = models.CharField(max_length=30, blank=True)
    latitude = models.FloatField(null=True, blank=True)
    longitude = models.FloatField(null=True, blank=True)


class Conflict(TimeStampedModel):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    imagery = models.ForeignKey(Imagery, on_delete=models.CASCADE, related_name="conflicts")
    field_observation = models.ForeignKey(FieldObservation, on_delete=models.CASCADE, related_name="conflicts")
    conflict_type = models.CharField(max_length=80, default="ai_field_disagreement")
    description = models.TextField()
    ai_claim = models.TextField(blank=True)
    field_claim = models.TextField(blank=True)
    severity = models.CharField(max_length=30, default="medium")
    status = models.CharField(max_length=30, default="open")
    ai_resolution = models.TextField(blank=True)
    resolved_by = models.CharField(max_length=120, blank=True)
    resolved_at = models.DateTimeField(null=True, blank=True)


class Zone(TimeStampedModel):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=160)
    latitude = models.FloatField()
    longitude = models.FloatField()
    affected_population = models.PositiveIntegerField(default=0)
    vulnerability = models.FloatField(default=0, help_text="0-100")
    critical_infrastructure = models.FloatField(default=0, help_text="0-100")
    accessibility = models.FloatField(default=100, help_text="0-100, higher is easier")
    severity = models.FloatField(default=0, help_text="0-100")
    verified = models.BooleanField(default=False)
    priority_score = models.FloatField(default=0)
    priority_level = models.CharField(max_length=20, default="low")
    priority_reason = models.TextField(blank=True)


class Infrastructure(TimeStampedModel):
    class FacilityType(models.TextChoices):
        HOSPITAL = "hospital", "Hospital"
        SHELTER = "shelter", "Shelter"
        SCHOOL = "school", "School"
        FIRE = "fire_station", "Fire Station"
        POLICE = "police_station", "Police Station"
        OTHER = "other", "Other"

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=160)
    facility_type = models.CharField(max_length=40, choices=FacilityType.choices, default=FacilityType.OTHER)
    latitude = models.FloatField()
    longitude = models.FloatField()
    capacity = models.PositiveIntegerField(default=0)
    operational = models.BooleanField(default=True)
    zone = models.ForeignKey(Zone, null=True, blank=True, on_delete=models.SET_NULL, related_name="infrastructure")


class Resource(TimeStampedModel):
    class ResourceType(models.TextChoices):
        TEAM = "team", "Rescue Team"
        AMBULANCE = "ambulance", "Ambulance"
        FIRE_TRUCK = "fire_truck", "Fire Truck"
        OTHER = "other", "Other"

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=160)
    resource_type = models.CharField(max_length=30, choices=ResourceType.choices, default=ResourceType.TEAM)
    capabilities = models.JSONField(default=list, blank=True)
    available = models.BooleanField(default=True)
    latitude = models.FloatField(null=True, blank=True)
    longitude = models.FloatField(null=True, blank=True)


class Mission(TimeStampedModel):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    resource = models.ForeignKey(Resource, on_delete=models.CASCADE, related_name="missions")
    zone = models.ForeignKey(Zone, on_delete=models.CASCADE, related_name="missions")
    destination = models.ForeignKey(Infrastructure, null=True, blank=True, on_delete=models.SET_NULL, related_name="missions")
    mission_order = models.PositiveIntegerField(default=1)
    eta_minutes = models.PositiveIntegerField(default=0)
    route_summary = models.TextField(blank=True)
    reason = models.TextField(blank=True)
    status = models.CharField(max_length=30, default="planned")


class Communication(TimeStampedModel):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    authority = models.CharField(max_length=160)
    channel = models.CharField(max_length=40, default="email")
    subject = models.CharField(max_length=240)
    message = models.TextField()
    status = models.CharField(max_length=30, default="queued")
    triggered_by = models.CharField(max_length=120, blank=True)
    sent_at = models.DateTimeField(null=True, blank=True)


class AuditEvent(TimeStampedModel):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    action = models.CharField(max_length=100)
    entity_type = models.CharField(max_length=100)
    entity_id = models.CharField(max_length=100)
    actor = models.CharField(max_length=120, blank=True)
    details = models.JSONField(default=dict, blank=True)


class Report(TimeStampedModel):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    report_type = models.CharField(max_length=80, default="priority_response")
    title = models.CharField(max_length=240)
    summary = models.TextField()
    data = models.JSONField(default=dict, blank=True)
    generated_by = models.CharField(max_length=120, default="VisionResQ")
    ai_generated = models.BooleanField(default=True)
