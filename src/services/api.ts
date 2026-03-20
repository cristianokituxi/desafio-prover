const API_BASE_URL = "https://mock.api.local";

type RequestMethod = "GET" | "POST" | "PUT" | "DELETE";

type RequestConfig = {
  method?: RequestMethod;
  body?: unknown;
};


export async function apiRequest<T>(path: string, config: RequestConfig = {}): Promise<T> {
  const { method = "GET", body } = config;

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: body !== undefined ? { "Content-Type": "application/json" } : undefined,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    let message = "Falha inesperada ao comunicar com o servidor.";
    try {
      const errorBody = (await response.json()) as { message?: string } | null;
      if (errorBody?.message) {
        message = errorBody.message;
      }
    } catch {
      // ignore JSON parse errors on error responses
    }
    throw new Error(message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}
