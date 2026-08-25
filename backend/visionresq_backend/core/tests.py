from django.test import TestCase
from rest_framework.test import APIClient
from .models import Zone
from .utils import calculate_priority


class PriorityTests(TestCase):
    def test_priority_score(self):
        zone = Zone.objects.create(
            name="Test Zone",
            latitude=20.3,
            longitude=85.8,
            affected_population=5000,
            vulnerability=80,
            critical_infrastructure=70,
            accessibility=30,
            severity=90,
        )
        score, level, reason = calculate_priority(zone)
        self.assertGreater(score, 0)
        self.assertIn(level, {"medium", "high", "critical"})
        self.assertTrue(reason)


class HealthTests(TestCase):
    def test_health(self):
        client = APIClient()
        response = client.get("/api/health/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["status"], "ok")
