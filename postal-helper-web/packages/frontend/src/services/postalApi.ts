import type { ApiResponse } from '../types/postal';

const API_BASE_URL = 'http://localhost:3000';

export async function queryZipcode(address: string): Promise<ApiResponse> {
  const url = new URL('/api/postal/zipcode', API_BASE_URL);
  url.searchParams.set('address', address);

  const response = await fetch(url.toString());
  const data: ApiResponse = await response.json();

  if (!response.ok) {
    throw new Error(data.error || '查詢失敗');
  }

  return data;
}
