export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponseData {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  user: {
    id: number;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    role: string;
    status: string;
    lastLogin: string;
  };
}

export interface LoginApiResponse {
  success: boolean;
  message: string;
  data: LoginResponseData;
  timestamp: string;
}

export async function loginUser(credentials: LoginRequest): Promise<LoginResponseData> {
  const response = await fetch('http://localhost:8080/api/v1/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
  if (!response.ok) throw new Error(await response.text());
  const result: LoginApiResponse = await response.json();
  return result.data;
}

export async function refreshToken(refreshToken: string): Promise<LoginResponseData> {
  const response = await fetch('http://localhost:8080/api/v1/auth/refresh', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
  });
  if (!response.ok) throw new Error(await response.text());
  const result: LoginApiResponse = await response.json();
  return result.data;
}

export async function logout(refreshToken: string): Promise<void> {
  const response = await fetch('http://localhost:8080/api/v1/auth/logout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
  });
  if (!response.ok) throw new Error(await response.text());
}