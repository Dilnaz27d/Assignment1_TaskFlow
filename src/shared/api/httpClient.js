// Shared HTTP service.
// The ONLY place in the app that knows how to talk to the server.
// Feature API files (features/*/api) use it instead of calling fetch directly.

const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

async function request(path, { method = 'GET', body } = {}) {
  let response;

  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    // fetch throws only when the server cannot be reached at all.
    throw new Error('Cannot reach the server. Is the mock API running (npm run api)?');
  }

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status} ${response.statusText}`);
  }

  return response.status === 204 ? null : response.json();
}

export const httpClient = {
  get: (path) => request(path),
  post: (path, body) => request(path, { method: 'POST', body }),
  patch: (path, body) => request(path, { method: 'PATCH', body }),
  delete: (path) => request(path, { method: 'DELETE' }),
};
