export const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export function getClientId() {
  if (typeof window === "undefined") return "";
  try {
    let id = localStorage.getItem("vd_cid");
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("vd_cid", id);
    }
    return id;
  } catch {
    return "";
  }
}

export async function api(path, { method = "GET", body, token } = {}) {
  let res;
  try {
    res = await fetch(`${API}/api${path}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        "x-client-id": getClientId(),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("Can't reach the server. Is the backend running?");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Something went wrong.");
  return data;
}

export function formatDuration(sec) {
  if (!sec) return "";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}
