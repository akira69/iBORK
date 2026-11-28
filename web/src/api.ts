export class APIError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}
export async function api<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const signal = options.signal ?? AbortSignal.timeout(65000);
  const response = await fetch(`/api/${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
    signal,
  }).catch((error: unknown) => {
    signal.throwIfAborted();
    throw error;
  });
  if (!response.ok) {
    if (response.status === 401 && path !== "login" && path !== "session")
      window.dispatchEvent(new Event("session-expired"));
    const data: { error?: unknown } | null = await response
      .json()
      .catch(() => null);
    throw new APIError(
      typeof data?.error === "string" && data.error
        ? data.error
        : "Request failed",
      response.status,
    );
  }
  return (await response.json()) as T;
}
export function mutate(path: string, action: string, csrf: string) {
  return api(path, {
    method: "POST",
    headers: { "X-CSRF-Token": csrf },
    body: JSON.stringify({ action, confirm: action }),
  });
}
