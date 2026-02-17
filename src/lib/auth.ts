const API_KEY = import.meta.env.WORDPRESS_API_KEY || '';
const API_SECRET = import.meta.env.WORDPRESS_API_SECRET || '';

export interface AuthConfig {
  apiKey?: string;
  apiSecret?: string;
}

export function getAuthHeaders(): HeadersInit {
  const headers: HeadersInit = {
    'Content-Type': 'application/json'
  };

  if (API_KEY) {
    headers['X-API-Key'] = API_KEY;
  }

  if (API_SECRET) {
    headers['X-API-Secret'] = API_SECRET;
  }

  return headers;
}

export function validateAuth(config: AuthConfig): boolean {
  if (!API_KEY && !API_SECRET) {
    console.warn('[Auth] No API credentials configured. API calls will be unauthenticated.');
    return true;
  }

  if (config.apiKey && config.apiKey !== API_KEY) {
    console.error('[Auth] Invalid API key');
    return false;
  }

  if (config.apiSecret && config.apiSecret !== API_SECRET) {
    console.error('[Auth] Invalid API secret');
    return false;
  }

  return true;
}

export function createAuthenticatedRequest(
  url: string,
  options: RequestInit = {}
): Request {
  return new Request(url, {
    ...options,
    headers: {
      ...options.headers,
      ...getAuthHeaders()
    }
  });
}
