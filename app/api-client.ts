export type VillageRecord = {
  id: number;
  resource: string;
  name: string;
  status: string;
  village: string;
  ward: string | null;
  data: Record<string, unknown>;
  created_at: string;
  updated_at: string;
};

const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000").replace(/\/$/, "");

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  if (!response.ok) {
    const detail = await response.json().catch(() => null);
    throw new Error(detail?.detail || `API request failed (${response.status})`);
  }
  return response.status === 204 ? (undefined as T) : response.json();
}

export const villageApi = {
  create: (resource: string, body: Omit<VillageRecord, "id" | "resource" | "created_at" | "updated_at">) =>
    request<VillageRecord>(`/api/v1/${resource}`, { method: "POST", body: JSON.stringify(body) }),
  list: (resource: string, query = "") => request<{items: VillageRecord[]; total: number}>(`/api/v1/${resource}${query}`),
  get: (resource: string, id: number) => request<VillageRecord>(`/api/v1/${resource}/${id}`),
  update: (resource: string, id: number, body: Partial<VillageRecord>) =>
    request<VillageRecord>(`/api/v1/${resource}/${id}`, { method: "PATCH", body: JSON.stringify(body) }),
  remove: (resource: string, id: number) => request<void>(`/api/v1/${resource}/${id}`, { method: "DELETE" }),
  askGramMitra: (message: string, history: {role: "user" | "assistant"; content: string}[] = [], language = "hi") =>
    request<{answer: string; model: string}>("/api/v1/gram-mitra/chat", {
      method: "POST",
      body: JSON.stringify({ message, history, language }),
    }),
};
