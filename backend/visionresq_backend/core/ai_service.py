import json
import re
from pathlib import Path

from django.conf import settings
from google import genai
from google.genai import types


class GeminiServiceError(Exception):
    pass


def _client():
    if not settings.GEMINI_API_KEY:
        raise GeminiServiceError(
            "GEMINI_API_KEY is missing. Put your Gemini API key in the .env file."
        )
    return genai.Client(api_key=settings.GEMINI_API_KEY)


def _extract_json(text):
    text = (text or "").strip()
    if not text:
        raise GeminiServiceError("Gemini returned an empty response.")

    try:
        return json.loads(text)
    except json.JSONDecodeError:
        match = re.search(r"\{.*\}", text, flags=re.DOTALL)
        if match:
            try:
                return json.loads(match.group(0))
            except json.JSONDecodeError:
                pass
    raise GeminiServiceError("Gemini did not return valid JSON.")


DAMAGE_PROMPT = """
You are VisionResQ's disaster imagery analysis assistant.

Analyze the supplied disaster image for operational decision support.
Do NOT claim certainty that cannot be established from the image.
Return ONLY valid JSON with exactly these top-level keys:
summary, damage_level, confidence, findings, evidence, affected_objects, accessibility, safety_notes.

Rules:
- damage_level must be one of: none, minor, moderate, severe, critical, unknown.
- confidence is a number from 0 to 1.
- findings is an array of objects with:
  category, description, severity, confidence.
- evidence is an array of short visual observations supporting the findings.
- affected_objects may include buildings, roads, bridges, vehicles, utilities, people, vegetation, etc.
- accessibility should contain road_status and explanation.
- If the image is ambiguous, use unknown/low confidence rather than inventing facts.
- Do not identify private individuals.
- This is not a substitute for field verification.
"""


def analyze_image(image_path, notes=""):
    path = Path(image_path)
    try:
        image_bytes = path.read_bytes()
    except OSError as exc:
        raise GeminiServiceError(f"Could not read uploaded image: {exc}") from exc

    mime = _mime_from_suffix(path.suffix.lower())
    prompt = DAMAGE_PROMPT
    if notes:
        prompt += f"\nAdditional field note from the uploader:\n{notes}"

    client = _client()
    try:
        response = client.models.generate_content(
            model=settings.GEMINI_MODEL,
            contents=[
                types.Part.from_bytes(data=image_bytes, mime_type=mime),
                prompt,
            ],
            config=types.GenerateContentConfig(
                temperature=0.1,
                response_mime_type="application/json",
            ),
        )
    except Exception as exc:
        raise GeminiServiceError(f"Gemini image analysis failed: {exc}") from exc

    data = _extract_json(getattr(response, "text", ""))
    data.setdefault("summary", "No summary returned.")
    data.setdefault("damage_level", "unknown")
    data.setdefault("confidence", 0)
    data.setdefault("findings", [])
    data.setdefault("evidence", [])
    data.setdefault("affected_objects", [])
    data.setdefault("accessibility", {"road_status": "unknown", "explanation": ""})
    data.setdefault("safety_notes", [])
    return data, getattr(response, "text", "")


def generate_text(prompt, json_output=False):
    client = _client()
    config = types.GenerateContentConfig(
        temperature=0.2,
        response_mime_type="application/json" if json_output else "text/plain",
    )
    try:
        response = client.models.generate_content(
            model=settings.GEMINI_MODEL,
            contents=prompt,
            config=config,
        )
    except Exception as exc:
        raise GeminiServiceError(f"Gemini request failed: {exc}") from exc

    text = getattr(response, "text", "") or ""
    return _extract_json(text) if json_output else text


def conflict_analysis(ai_claim, field_claim):
    prompt = f"""
You are a disaster-response verification assistant.
Compare an AI observation with a field observation.

AI observation:
{ai_claim}

Field observation:
{field_claim}

Return ONLY JSON:
{{
  "is_conflict": true/false,
  "conflict_type": "string",
  "severity": "low|medium|high|critical",
  "description": "short explanation",
  "recommended_action": "what a human responder should verify next"
}}
"""
    return generate_text(prompt, json_output=True)


def priority_reason(zones):
    prompt = f"""
You are a disaster-response prioritisation assistant.
Given these affected zones, explain the ranking using severity, affected population,
vulnerability, critical infrastructure and accessibility. Do not invent data.

Zones:
{json.dumps(zones, indent=2)}

Return ONLY JSON:
{{
  "ordered_zone_ids": ["..."],
  "explanation": "concise reasoning",
  "cautions": ["..."]
}}
"""
    return generate_text(prompt, json_output=True)


def mission_plan(resources, zones):
    prompt = f"""
You are a disaster-response mission-planning assistant.
Allocate available rescue resources to affected zones. Consider capabilities,
severity, affected population, vulnerability, accessibility and approximate
travel distance when coordinates are available.

Resources:
{json.dumps(resources, indent=2)}

Zones:
{json.dumps(zones, indent=2)}

Return ONLY JSON:
{{
  "assignments": [
    {{
      "resource_id": "...",
      "zone_id": "...",
      "priority_order": 1,
      "eta_minutes": 0,
      "reason": "..."
    }}
  ],
  "overall_reasoning": "..."
}}
"""
    return generate_text(prompt, json_output=True)


def report_summary(payload):
    prompt = f"""
Create a concise operational disaster-response report from the following verified
system data. Clearly distinguish AI findings from verified human information.
Do not invent facts.

DATA:
{json.dumps(payload, indent=2)}

Return ONLY JSON:
{{
  "title": "string",
  "summary": "string",
  "key_findings": ["..."],
  "priority_actions": ["..."],
  "verification_notes": ["..."]
}}
"""
    return generate_text(prompt, json_output=True)


def _mime_from_suffix(suffix):
    mapping = {
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".png": "image/png",
        ".webp": "image/webp",
        ".gif": "image/gif",
    }
    return mapping.get(suffix, "application/octet-stream")
