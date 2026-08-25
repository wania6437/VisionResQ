from django.core.management.base import BaseCommand
from core.models import Zone, Infrastructure, Resource
from core.utils import calculate_priority


class Command(BaseCommand):
    help = "Create small demo dataset for VisionResQ."

    def handle(self, *args, **options):
        if not Zone.objects.exists():
            z1 = Zone.objects.create(
                name="Zone 1 - Flooded Settlement",
                latitude=20.2961, longitude=85.8245,
                affected_population=4500, vulnerability=80,
                critical_infrastructure=70, accessibility=35, severity=90,
            )
            z2 = Zone.objects.create(
                name="Zone 2 - Road Damage",
                latitude=20.3000, longitude=85.8100,
                affected_population=1800, vulnerability=55,
                critical_infrastructure=60, accessibility=50, severity=65,
            )
            z3 = Zone.objects.create(
                name="Zone 3 - Minor Damage",
                latitude=20.2850, longitude=85.8350,
                affected_population=700, vulnerability=30,
                critical_infrastructure=20, accessibility=85, severity=30,
            )
            for z in (z1, z2, z3):
                score, level, reason = calculate_priority(z)
                z.priority_score = score
                z.priority_level = level
                z.priority_reason = reason
                z.save()

        if not Infrastructure.objects.exists():
            Infrastructure.objects.create(
                name="Demo Hospital",
                facility_type="hospital",
                latitude=20.2965, longitude=85.8300,
                capacity=200, operational=True,
            )
            Infrastructure.objects.create(
                name="Demo Relief Shelter",
                facility_type="shelter",
                latitude=20.2900, longitude=85.8200,
                capacity=500, operational=True,
            )

        if not Resource.objects.exists():
            Resource.objects.create(
                name="Rescue Team Alpha",
                resource_type="team",
                capabilities=["search_and_rescue", "flood_response"],
                available=True, latitude=20.3100, longitude=85.8400,
            )
            Resource.objects.create(
                name="Ambulance 01",
                resource_type="ambulance",
                capabilities=["medical_transport", "first_aid"],
                available=True, latitude=20.2800, longitude=85.8200,
            )
            Resource.objects.create(
                name="Fire Unit 01",
                resource_type="fire_truck",
                capabilities=["rescue", "debris_clearance"],
                available=True, latitude=20.3050, longitude=85.8000,
            )

        self.stdout.write(self.style.SUCCESS("VisionResQ demo data is ready."))
