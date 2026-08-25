from django.contrib import admin
from .models import (
    Imagery, FieldObservation, Conflict, Zone, Infrastructure,
    Resource, Mission, Communication, AuditEvent, Report
)

for model in [
    Imagery, FieldObservation, Conflict, Zone, Infrastructure,
    Resource, Mission, Communication, AuditEvent, Report
]:
    admin.site.register(model)
