import {getBrowserApiBase, apiUrl} from './url';
import {requestJson} from './request';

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

export async function login(credentials: {
  email: string;
  password: string;
}): Promise<AuthResponse> {
  return requestJson<AuthResponse>(
    `${API_BASE}/auth/login`,
    {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      credentials: 'include',
      body: JSON.stringify(credentials),
    },
    {fallbackMessage: 'Erreur lors de la connexion'}
  );
}

export async function register(payload: {
  firstname: string;
  lastname: string;
  email: string;
  password: string;
}): Promise<AuthResponse> {
  return requestJson<AuthResponse>(
    `${API_BASE}/auth/register`,
    {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        email: payload.email,
        password: payload.password,
        firstName: payload.firstname,
        lastName: payload.lastname,
      }),
    },
    {fallbackMessage: 'Erreur lors de la création du compte'}
  );
}

export async function fetchUser(): Promise<AuthResponse | null> {
  try {
    return await requestJson<AuthResponse>(
      `${API_BASE}/auth/me`,
      {
        method: 'GET',
        credentials: 'include',
      },
      {fallbackMessage: 'Erreur lors de la récupération du profil'}
    );
  } catch {
    return null;
  }
}

export async function logout(): Promise<void> {
  await requestJson<{message?: string}>(
    `${API_BASE}/auth/logout`,
    {
      method: 'POST',
      credentials: 'include',
    },
    {fallbackMessage: 'Erreur lors de la déconnexion'}
  );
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
  return requestJson<VerifyEmailResponse>(
    `${API_BASE}/auth/verify-email?token=${encodeURIComponent(token)}`,
    {
      method: 'POST',
    },
    {fallbackMessage: 'Impossible de vérifier votre adresse e-mail'}
  );
}

export interface ForgotPasswordResponse {
  message: string;
}

export async function forgotPassword(email: string) {
  return requestJson<ForgotPasswordResponse>(
    `${API_BASE}/auth/forgot-password`,
    {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({email}),
    },
    {fallbackMessage: 'Impossible d’envoyer l’email de réinitialisation'}
  );
}

export interface ResetPasswordResponse {
  message: string;
}

export async function resetPassword(token: string, newPassword: string) {
  return requestJson<ResetPasswordResponse>(
    `${API_BASE}/auth/reset-password`,
    {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({token, newPassword}),
    },
    {fallbackMessage: 'Impossible de réinitialiser le mot de passe'}
  );
}
