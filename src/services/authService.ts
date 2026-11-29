import { api, setToken } from '@/lib/api';

const exchangeInFlight = new Map<string, Promise<string>>();

export function exchangeAuthCode(code: string): Promise<string> {
  const existing = exchangeInFlight.get(code);
  if (existing) {
    return existing;
  }

  const promise = api
    .post<{ token: string }>('/auth/exchange', { code })
    .then((response) => {
      setToken(response.data.token);
      return response.data.token;
    });

  exchangeInFlight.set(code, promise);
  return promise;
}