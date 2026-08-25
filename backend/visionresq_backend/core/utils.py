from math import atan2, cos, radians, sin, sqrt
from .models import AuditEvent


def audit(action, entity_type, entity_id, actor="", details=None):
    return AuditEvent.objects.create(
        action=action,
        entity_type=entity_type,
        entity_id=str(entity_id),
        actor=actor or "",
        details=details or {},
    )


def haversine_km(lat1, lon1, lat2, lon2):
    if None in (lat1, lon1, lat2, lon2):
        return 9999
    r = 6371.0
    p1, p2 = radians(lat1), radians(lat2)
    dp = radians(lat2 - lat1)
    dl = radians(lon2 - lon1)
    a = sin(dp / 2) ** 2 + cos(p1) * cos(p2) * sin(dl / 2) ** 2
    return 2 * r * atan2(sqrt(a), sqrt(max(0, 1 - a)))


def calculate_priority(zone):
    population_score = min(zone.affected_population / 10000 * 100, 100)
    accessibility_risk = 100 - max(0, min(zone.accessibility, 100))

    score = (
        zone.severity * 0.35
        + population_score * 0.20
        + zone.vulnerability * 0.15
        + zone.critical_infrastructure * 0.15
        + accessibility_risk * 0.15
    )
    score = round(max(0, min(score, 100)), 2)

    if score >= 75:
        level = "critical"
    elif score >= 55:
        level = "high"
    elif score >= 35:
        level = "medium"
    else:
        level = "low"

    reason = (
        f"Score {score}/100 from severity ({zone.severity:.1f}), "
        f"population impact ({zone.affected_population}), vulnerability "
        f"({zone.vulnerability:.1f}), critical infrastructure "
        f"({zone.critical_infrastructure:.1f}) and accessibility risk "
        f"({accessibility_risk:.1f})."
    )
    return score, level, reason
