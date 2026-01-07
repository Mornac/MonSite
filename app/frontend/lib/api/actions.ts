import {getBrowserApiBase} from './url';
import {requestJson} from './request';

export interface CreateActionDto {
  title: string;
  description: string;
  imageUrl?: string;
  published?: boolean;
}

export interface ActionDto {
  id: string;
  title: string;
  description: string;
  imageUrl?: string | null;
  published: boolean;
  publishedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

const API_BASE = getBrowserApiBase();

// create
export async function createAction(action: CreateActionDto) {
  return requestJson<ActionDto>(
    `${API_BASE}/actions`,
    {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      credentials: 'include',
      body: JSON.stringify(action),
    },
    {fallbackMessage: 'Erreur lors de la création de l’action'}
  );
}

// GET one by ID
export async function getActionById(id: string): Promise<ActionDto> {
  return requestJson<ActionDto>(
    `${API_BASE}/actions/${id}`,
    {
      method: 'GET',
      credentials: 'include',
    },
    {fallbackMessage: `Erreur lors de la récupération de l’action ${id}`}
  );
}

// GET all
export async function getActions(): Promise<ActionDto[]> {
  return requestJson<ActionDto[]>(
    `${API_BASE}/actions`,
    {
      method: 'GET',
      credentials: 'include',
    },
    {fallbackMessage: 'Erreur lors de la récupération des actions'}
  );
}

// PATCH partial update
export async function patchAction(id: string, dto: Partial<CreateActionDto>) {
  return requestJson<ActionDto>(
    `${API_BASE}/actions/${id}`,
    {
      method: 'PATCH',
      headers: {'Content-Type': 'application/json'},
      credentials: 'include',
      body: JSON.stringify(dto),
    },
    {fallbackMessage: 'Erreur lors de la mise à jour de l’action'}
  );
}

// DELETE
export async function deleteAction(id: string) {
  return requestJson<{message?: string}>(
    `${API_BASE}/actions/${id}`,
    {
      method: 'DELETE',
      credentials: 'include',
    },
    {fallbackMessage: 'Erreur lors de la suppression de l’action'}
  );
}
