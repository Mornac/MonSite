// lib/api/user.ts
import {getBrowserApiBase} from './url';
import {requestJson} from './request';

export interface CreateUserDto {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
}

export interface UserDto {
  id: string;
  email: string;
  firstName?: string | null;
  lastName?: string | null;
  emailVerified: boolean;
  createdAt: string;
  updatedAt?: string;
}

const API_BASE = getBrowserApiBase();

// GET all users
export async function getUsers(): Promise<UserDto[]> {
  return requestJson<UserDto[]>(
    `${API_BASE}/user`,
    {
      method: 'GET',
      credentials: 'include',
    },
    {fallbackMessage: 'Erreur lors de la récupération des utilisateurs'}
  );
}

// GET user by ID
export async function getUserById(id: string): Promise<UserDto> {
  return requestJson<UserDto>(
    `${API_BASE}/user/by-id/${id}`,
    {
      method: 'GET',
      credentials: 'include',
    },
    {fallbackMessage: 'Utilisateur non trouvé'}
  );
}

// DELETE user
export async function deleteUser(id: string) {
  return requestJson<{message?: string}>(
    `${API_BASE}/user/${id}`,
    {
      method: 'DELETE',
      credentials: 'include',
    },
    {fallbackMessage: 'Erreur lors de la suppression de l’utilisateur'}
  );
}

// PATCH/PUT user
export async function updateUser(
  id: string,
  dto: Partial<Pick<UserDto, 'firstName' | 'lastName' | 'email'>> & {
    password?: string;
  }
): Promise<UserDto> {
  return requestJson<UserDto>(
    `${API_BASE}/user/${id}`,
    {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(dto),
    },
    {fallbackMessage: 'Erreur lors de la mise à jour de l’utilisateur'}
  );
}
