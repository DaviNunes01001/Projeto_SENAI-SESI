// Usa a API publicada por padrão; VITE_API_URL permite apontar para outro ambiente.
const apiBaseUrl = (
  import.meta.env.VITE_API_URL || "https://apihub-roan.vercel.app"
).replace(/\/+$/, "");

export function apiUrl(path) {
  return `${apiBaseUrl}${path}`;
}

export function apiFetch(path, options) {
  return fetch(apiUrl(path), options);
}
