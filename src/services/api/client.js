export function getApiBaseUrl() {
  return import.meta.env.VITE_API_BASE_URL || '';
}

export async function apiGet(path, { token } = {}) {
  const baseUrl = getApiBaseUrl();

  if (!baseUrl) {
    throw new Error('VITE_API_BASE_URL er ikke satt. Legg til API-url i .env.local når du har et API.');
  }

  const response = await fetch(`${baseUrl}${path}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

  if (!response.ok) {
    throw new Error(`API-kall feilet med status ${response.status}`);
  }

  return response.json();
}
