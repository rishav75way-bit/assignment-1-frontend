const BASE_URL = import.meta.env.VITE_API_BASE_URL as string;

type HttpMethod = "GET" | "POST" | "DELETE" | "PATCH" | "PUT";

export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

type RequestOptions = {
  method?: HttpMethod;
  token?: string | null;
  body?: unknown;
  isFormData?: boolean;
};

export async function http<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const url = `${BASE_URL}${path}`;

  const headers: Record<string, string> = {};
  if (options.token) headers.Authorization = `Bearer ${options.token}`;

  let body: BodyInit | undefined;
  if (options.body !== undefined) {
    if (options.isFormData) {
      body = options.body as FormData;
    } else {
      headers["Content-Type"] = "application/json";
      body = JSON.stringify(options.body);
    }
  }

  const res = await fetch(url, {
    method: options.method ?? "GET",
    headers,
    body,
    credentials: "include", 
  });

  const contentType = res.headers.get("content-type") || "";

  const payload = contentType.includes("application/json") ? await res.json() : null;

  if (!res.ok) {
    const message = payload?.message || `Request failed (${res.status})`;
    throw new HttpError(res.status, message);
  }

  return payload as T;
}
