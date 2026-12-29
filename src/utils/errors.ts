import axios from 'axios';

/** Picks the clearest error message the API sent, or uses the fallback text. */
export function getErrorMessage(err: unknown, fallback: string): string {
  if (!axios.isAxiosError(err)) return fallback;
  const data = err.response?.data;
  return data?.message || data?.errors?.join?.(' ') || fallback;
}
