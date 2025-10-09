import type { ApiResponse } from '../../../shared/types';
import type { LoginRequest, LoginResponseData } from '../types';

export async function loginUser(credentials: LoginRequest): Promise<LoginResponseData> {
  const response = await fetch('http://localhost:8080/api/v1/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
  
  if (!response.ok) {
    throw new Error(await response.text());
  }
  
  const result: ApiResponse<LoginResponseData> = await response.json();
  return result.data;
}

export async function refreshToken(refreshToken: string): Promise<LoginResponseData> {
  const response = await fetch('http://localhost:8080/api/v1/auth/refresh', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
  });
  
  if (!response.ok) {
    throw new Error(await response.text());
  }
  
  const result: ApiResponse<LoginResponseData> = await response.json();
  return result.data;
}

export async function logout(refreshToken: string): Promise<void> {
  const response = await fetch('http://localhost:8080/api/v1/auth/logout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
  });
  
  if (!response.ok) {
    throw new Error(await response.text());
  }
}