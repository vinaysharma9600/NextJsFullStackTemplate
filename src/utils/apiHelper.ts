//@ts-ignore
import Cookies from 'js-cookie';

export async function secureFetch<T>(
  url: string,
  options: RequestInit = {}
): Promise<T> {
  const token = Cookies.get('admin_jwt'); // or rename to 'jwt' if you use a unified cookie

  const headers: HeadersInit = {
    ...(options.headers || {}),
    'Authorization': token ? `Bearer ${token}` : '',
  };

  // Merge with existing options
  const finalOptions: RequestInit = {
    ...options,
    headers,
  };

  const response = await fetch(url, finalOptions);

  if (response.status === 401 || response.status === 403) {
    // Token expired or unauthorized
    Cookies.remove('admin_jwt');
    Cookies.remove('userType');
    throw new Error('Unauthorized access. You have been logged out.');
    
  }

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || `API Error: ${response.statusText}`);
  }

  return response.json();
}
