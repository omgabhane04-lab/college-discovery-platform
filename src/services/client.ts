function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("ciq_token");
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<{ data?: T; error?: string }> {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...((options.headers as Record<string, string>) ?? {}),
  };

  try {
    const res = await fetch(`/api${path}`, { ...options, headers });
    const json = await res.json();
    if (!res.ok) return { error: json.error ?? "Something went wrong" };
    return { data: json.data };
  } catch {
    return { error: "Network error. Please try again." };
  }
}

export const apiClient = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, body: unknown) =>
    request<T>(path, { method: "POST", body: JSON.stringify(body) }),
};

export function storeToken(token: string) {
  localStorage.setItem("ciq_token", token);
}

export function clearToken() {
  localStorage.removeItem("ciq_token");
}

export function hasToken(): boolean {
  return !!getToken();
}
