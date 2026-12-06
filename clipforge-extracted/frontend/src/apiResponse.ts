export async function readApiResponse<T>(response: Response): Promise<T> {
  const contentType = response.headers.get("content-type") || "";
  const body = await response.text();
  let payload: unknown = body;

  if (body && (contentType.includes("application/json") || /^[\s]*[\[{]/.test(body))) {
    try {
      payload = JSON.parse(body);
    } catch {
      // Keep the original text for an actionable HTTP error below.
    }
  }

  if (!response.ok) {
    if (typeof payload === "string" && /<!doctype\s+html|<html[\s>]/i.test(payload)) {
      throw new Error(`The API returned an HTML page instead of JSON (HTTP ${response.status}). Check the API rewrite and backend deployment.`);
    }
    if (payload && typeof payload === "object") {
      const error = payload as { detail?: unknown; message?: unknown; error?: unknown };
      const detail = error.detail ?? error.message ?? error.error;
      if (typeof detail === "string" && detail.trim()) throw new Error(detail);
      if (detail !== undefined) throw new Error(JSON.stringify(detail));
    }
    const message = typeof payload === "string" ? payload.trim() : "";
    throw new Error(message || `API request failed (HTTP ${response.status}).`);
  }

  if (typeof payload === "string" && /<!doctype\s+html|<html[\s>]/i.test(payload)) {
    throw new Error(`The API returned an HTML page instead of JSON (HTTP ${response.status}). Check the API rewrite and backend deployment.`);
  }
  return payload as T;
}
