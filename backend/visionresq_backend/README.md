# VisionResQ Backend

Django + Django REST Framework + PostgreSQL + Gemini multimodal AI backend for the VisionResQ disaster-intelligence workflow.

## What is included

- Disaster imagery upload and Gemini vision analysis
- Structured damage findings with severity/confidence/evidence
- Human verification: approve, reject, correct
- AI-vs-field conflict detection
- Priority-zone scoring using severity, population, vulnerability, infrastructure and accessibility
- Resource-aware rescue mission planning
- Infrastructure intelligence
- Authority communication records
- Evidence/audit trail
- Structured reports
- Dashboard summary
- CORS support for React/Vite frontend
- PostgreSQL configuration
- Health endpoint

## Important AI note

Gemini is an AI assistant for decision support. It does not replace a qualified disaster-response authority or field verification. The backend deliberately stores AI findings separately from human verification.

## API base

`http://127.0.0.1:8000/api`

## Quick start (Windows)

1. Install Python 3.11+ and PostgreSQL.
2. Extract this ZIP.
3. Open terminal in the extracted `visionresq_backend` folder.
4. Create a virtual environment:

```powershell
python -m venv .venv
.venv\Scripts\activate
```

5. Install packages:

```powershell
python -m pip install --upgrade pip
pip install -r requirements.txt
```

6. Create a PostgreSQL database:

```sql
CREATE DATABASE visionresq;
```

The PostgreSQL user/password can be changed in `.env`.

7. Copy `.env.example` to `.env` and put your Gemini API key in `GEMINI_API_KEY`.

8. Run migrations:

```powershell
python manage.py migrate
```

9. Start the server:

```powershell
python manage.py runserver
```

10. Test:

- `GET http://127.0.0.1:8000/api/health/`
- `GET http://127.0.0.1:8000/api/dashboard/summary/`

## Gemini

The backend uses Google's official `google-genai` Python SDK and sends uploaded image bytes directly to Gemini for multimodal analysis.

Default model:

`gemini-3.6-flash`

Change it with `GEMINI_MODEL` in `.env` if your Google AI account exposes a different Gemini model.

## Main endpoints

### Imagery

- `POST /api/imagery/analyze/` multipart/form-data
  - `image`: image file
  - `title`: optional
  - `latitude`: optional
  - `longitude`: optional
  - `incident_id`: optional
  - `notes`: optional

- `GET /api/imagery/`
- `GET /api/imagery/<uuid>/`

### Human verification

- `POST /api/imagery/<uuid>/verify/`
  - `status`: `approved`, `rejected`, or `corrected`
  - `verified_damage_level`: optional
  - `verified_summary`: optional
  - `reviewer`: optional

### Field observations

- `POST /api/field-observations/`
- `GET /api/field-observations/`

### Conflict detection

- `POST /api/conflicts/detect/`
  - `analysis_id`
  - `field_observation_id`
- `GET /api/conflicts/`

### Priority zones

- `POST /api/zones/`
- `GET /api/zones/`
- `POST /api/priority/recalculate/`
- `GET /api/priority/zones/`

### Mission planner

- `POST /api/resources/`
- `GET /api/resources/`
- `POST /api/missions/plan/`
- `GET /api/missions/`

### Infrastructure

- `POST /api/infrastructure/`
- `GET /api/infrastructure/`

### Authority communication

- `POST /api/communications/`
- `GET /api/communications/`

### Reports

- `POST /api/reports/generate/`
- `GET /api/reports/`

### Audit

- `GET /api/audit/`

## Example image request

PowerShell:

```powershell
curl.exe -X POST "http://127.0.0.1:8000/api/imagery/analyze/" `
  -F "image=@C:\path\to\damage.jpg" `
  -F "title=Flooded road" `
  -F "latitude=20.2961" `
  -F "longitude=85.8245" `
  -F "notes=Possible road blockage near settlement"
```

The response contains the saved image record and Gemini prediction.

## React/Axios example

```js
const form = new FormData();
form.append("image", file);
form.append("title", "Post-disaster image");

const response = await axios.post(
  "http://127.0.0.1:8000/api/imagery/analyze/",
  form,
  { headers: { "Content-Type": "multipart/form-data" } }
);

console.log(response.data);
```

## Frontend integration chain

Upload image
-> Django API
-> Gemini vision analysis
-> save AI finding
-> human verification
-> field observation
-> conflict detection
-> priority calculation
-> mission planning
-> dashboard/map
-> communication/report
-> audit trail

## Production checklist

- Set `DEBUG=False`
- Use a strong `DJANGO_SECRET_KEY`
- Use a managed PostgreSQL database
- Restrict `CORS_ALLOWED_ORIGINS`
- Store media in object storage
- Add authentication/role-based access before production
- Add rate limiting and monitoring
- Keep a human approval step for operational decisions
