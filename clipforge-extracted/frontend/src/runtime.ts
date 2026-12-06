const configuredApi = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");
const renderBackendOrigin = "https://clipforge-backend-rcf7.onrender.com";

export function apiUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) {
    try {
      const url = new URL(path);
      if (url.origin === renderBackendOrigin && url.pathname.startsWith("/media/")) {
        return `${url.pathname}${url.search}${url.hash}`;
      }
    } catch {
      return path;
    }
    return path;
  }
  if (!configuredApi) return path;
  return `${configuredApi}${path}`;
}

export const API_BASE_URL = configuredApi;
