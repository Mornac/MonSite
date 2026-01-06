import {getBrowserApiBase, apiUrl} from './url';

const API_BASE = getBrowserApiBase();

export interface AuthUserDto {
  id: string;
  email: string;
  role: string;
  firstName?: string | null;
}

export interface AuthResponse {
  user: AuthUserDto;
  access_token?: string;
}

async function handleJson<T>(res: Response): Promise<T> {
  const data = (await res.json().catch(() => null)) as T | null;
  if (!res.ok) {
    throw new Error(
      (data as {message?: string} | null)?.message ?? 'Unexpected auth error'
    );
  }
  if (!data) throw new Error('Réponse vide du serveur');
  return data;
}

export async function login(credentials: {
  email: string;
  password: string;
}): Promise<AuthResponse> {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    credentials: 'include',
    body: JSON.stringify(credentials),
  });
  return handleJson<AuthResponse>(res);
}

export async function register(payload: {
  firstname: string;
  lastname: string;
  email: string;
  password: string;
}): Promise<AuthResponse> {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
      email: payload.email,
      password: payload.password,
      firstName: payload.firstname,
      lastName: payload.lastname,
    }),
  });
  return handleJson<AuthResponse>(res);
}

export async function fetchUser(): Promise<AuthResponse | null> {
  const res = await fetch(`${API_BASE}/auth/me`, {
    method: 'GET',
    credentials: 'include',
  });

  if (!res.ok) {
    return null;
  }

  const data = (await res.json().catch(() => null)) as AuthResponse | null;
  return data;
}

export async function logout(): Promise<void> {
  const res = await fetch(`${API_BASE}/auth/logout`, {
    method: 'POST',
    credentials: 'include',
  });

  if (!res.ok) throw new Error('Logout failed');
}

export function loginWithGoogle() {
  window.location.href = apiUrl('auth/google');
}

export interface VerifyEmailResponse {
  message: string;
  user?: AuthUserDto;
}

export async function verifyEmail(
  token: string
): Promise<VerifyEmailResponse> {
  const res = await fetch(
    `${API_BASE}/auth/verify-email?token=${encodeURIComponent(token)}`,
    {
      method: 'POST',
    }
  );
  return handleJson<VerifyEmailResponse>(res);
}

export interface ForgotPasswordResponse {
  message: string;
}

export async function forgotPassword(email: string) {
  const res = await fetch(`${API_BASE}/auth/forgot-password`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({email}),
  });
  return handleJson<ForgotPasswordResponse>(res);
}

export interface ResetPasswordResponse {
  message: string;
}

export async function resetPassword(token: string, newPassword: string) {
  const res = await fetch(`${API_BASE}/auth/reset-password`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({token, newPassword}),
  });
  return handleJson<ResetPasswordResponse>(res);
}
