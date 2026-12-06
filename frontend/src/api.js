
const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.detail || `API Error: ${response.status}`
    );
  }

  return data;
}

// Analyze one call
export async function analyzeCall(call) {
  return apiRequest("/api/v1/analyze", {
    method: "POST",
    body: JSON.stringify(call),
  });
}

// Analyze multiple calls
export async function analyzeBulkCalls(calls) {
  return apiRequest("/api/v1/analyze/bulk", {
    method: "POST",
    body: JSON.stringify({ calls }),
  });
}

// Retrieve a call's audit record
export async function getAuditRecord(callId) {
  return apiRequest(
    `/api/v1/audit/${encodeURIComponent(callId)}`
  );
}

// Backend health check
export async function checkBackendHealth() {
  return apiRequest("/");
}
