export interface UserRegistrationData {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone: string;
  role?: string;
}

export async function registerUser(userData: UserRegistrationData): Promise<any> {
  const response = await fetch('http://localhost:8080/api/v1/auth/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      ...userData,
      role: userData.role || 'ADMIN',
      status: 'ACTIVE'
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Error al registrar usuario: ${errorText}`);
  }

  return await response.json();
}
