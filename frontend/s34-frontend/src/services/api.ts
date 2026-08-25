const API_BASE_URL = "http://127.0.0.1:8000/api";

export async function healthCheck() {
  const response = await fetch(`${API_BASE_URL}/health/`);

  if (!response.ok) {
    throw new Error("Backend health check failed");
  }

  return response.json();
}

export async function analyzeImage(
  image: File,
  options?: {
    title?: string;
    incident_id?: string;
    latitude?: number;
    longitude?: number;
    notes?: string;
  }
) {
  const formData = new FormData();

  formData.append("image", image);

  if (options?.title) {
    formData.append("title", options.title);
  }

  if (options?.incident_id) {
    formData.append("incident_id", options.incident_id);
  }

  if (options?.latitude !== undefined) {
    formData.append("latitude", String(options.latitude));
  }

  if (options?.longitude !== undefined) {
    formData.append("longitude", String(options.longitude));
  }

  if (options?.notes) {
    formData.append("notes", options.notes);
  }

  const response = await fetch(`${API_BASE_URL}/imagery/analyze/`, {
    method: "POST",
    body: formData,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Image analysis failed");
  }

  return data;
}

export async function getZones() {
  const response = await fetch(`${API_BASE_URL}/zones/`);

  if (!response.ok) {
    throw new Error("Failed to fetch zones");
  }

  return response.json();
}

export async function getDashboardSummary() {
  const response = await fetch(`${API_BASE_URL}/dashboard/summary/`);

  if (!response.ok) {
    throw new Error("Failed to fetch dashboard summary");
  }

  return response.json();
}