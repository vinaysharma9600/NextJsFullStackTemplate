export interface ApiClientOptions {
  token?: string;
  apiKey?: string;
}

export async function apiClient<T>(
  url: string,
  options: RequestInit = {},
  clientOptions: ApiClientOptions = {}
): Promise<T> {
  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string>),
    'Content-Type': 'application/json',
  };
  if (clientOptions.token) {
    headers['Authorization'] = `Bearer ${clientOptions.token}`;
  }
  if (clientOptions.apiKey) {
    headers['x-api-key'] = clientOptions.apiKey;
  }
  const res = await fetch(url, {
    ...options,
    headers,
    credentials: 'include', // for httpOnly cookies if needed
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'API error');
  }
  return res.json();
}