import type { ApiResponse } from '../../../shared/types';
import type { LoginRequest, LoginResponseData } from '../types';

function extractFriendlyMessageFromText(text: string): string {

  let current: any = text;
  for (let i = 0; i < 2; i++) {
    try {
      if (typeof current === 'string') {
        current = JSON.parse(current);
      }
    } catch (_e) {
      break;
    }
  }

  if (current && typeof current === 'object') {
    const friendly = current.error || current.message || (current.data && current.data.message);
    if (friendly) return typeof friendly === 'string' ? friendly : JSON.stringify(friendly);
    // If object but no common fields, return its JSON string
    return JSON.stringify(current);
  }

  return String(text).trim();
}

export async function loginUser(credentials: LoginRequest): Promise<LoginResponseData> {
  const response = await fetch('http://localhost:8080/api/v1/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
  
  if (!response.ok) {
    const text = await response.text();
    const friendly = extractFriendlyMessageFromText(text);
    throw new Error(friendly);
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
    const text = await response.text();
    const friendly = extractFriendlyMessageFromText(text);
    throw new Error(friendly);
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
    const text = await response.text();
    const friendly = extractFriendlyMessageFromText(text);
    throw new Error(friendly);
  }
}