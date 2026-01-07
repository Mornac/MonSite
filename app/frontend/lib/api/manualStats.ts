import {requestJson} from './request';

// Types
export interface ManualStatisticDto {
  id: string;
  type: 'BENEFICIARIES' | 'CLOTHES_KG' | 'WORKSHOPS';
  totalQuantity: number;
  createdAt: string;
  updatedAt: string;
  entries?: ManualStatisticEntryDto[];
}

export interface ManualStatisticEntryDto {
  id: string;
  quantity: number;
  createdAt: string;
  updatedAt: string;
  manualStatisticId: string;
}

export interface CreateManualStatisticEntryDto {
  quantity: number;
}

export interface UpdateManualStatisticEntryDto {
  quantity?: number;
}

// Base URL Helper
function getApiBase(ssr = false) {
  return ssr
    ? process.env.API_BASE_SSR || 'http://backend:3001/api'
    : process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:3001/api';
}

// GET all manual stats
export async function getManualStats(
  ssr = false
): Promise<ManualStatisticDto[]> {
  return requestJson<ManualStatisticDto[]>(
    `${getApiBase(ssr)}/manual-stats`,
    {
      method: 'GET',
      cache: ssr ? 'no-store' : 'default',
      credentials: ssr ? 'omit' : 'include',
    },
    {fallbackMessage: 'Erreur lors de la récupération des statistiques'}
  );
}

// GET manual stat by ID
export async function getManualStatById(
  id: string,
  ssr = false
): Promise<ManualStatisticDto> {
  return requestJson<ManualStatisticDto>(
    `${getApiBase(ssr)}/manual-stats/${id}`,
    {
      method: 'GET',
      credentials: ssr ? 'omit' : 'include',
    },
    {fallbackMessage: 'Statistique non trouvée'}
  );
}

// GET manual stat by TYPE
export async function getManualStatByType(
  type: ManualStatisticDto['type'],
  ssr = false
): Promise<ManualStatisticDto> {
  return requestJson<ManualStatisticDto>(
    `${getApiBase(ssr)}/manual-stats/type/${type}`,
    {
      method: 'GET',
      credentials: ssr ? 'omit' : 'include',
    },
    {fallbackMessage: 'Statistique non trouvée'}
  );
}

// POST: Add entry (increment stat)
export async function addManualStatEntry(
  id: string,
  dto: CreateManualStatisticEntryDto,
  ssr = false
): Promise<ManualStatisticEntryDto> {
  return requestJson<ManualStatisticEntryDto>(
    `${getApiBase(ssr)}/manual-stats/${id}/entries`,
    {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      credentials: ssr ? 'omit' : 'include',
      body: JSON.stringify(dto),
    },
    {fallbackMessage: "Erreur lors de l'ajout d'une entrée"}
  );
}

// PATCH: Update specific entry
export async function updateManualStatEntry(
  id: string,
  entryId: string,
  dto: UpdateManualStatisticEntryDto,
  ssr = false
): Promise<ManualStatisticEntryDto> {
  return requestJson<ManualStatisticEntryDto>(
    `${getApiBase(ssr)}/manual-stats/${id}/entries/${entryId}`,
    {
      method: 'PATCH',
      headers: {'Content-Type': 'application/json'},
      credentials: ssr ? 'omit' : 'include',
      body: JSON.stringify(dto),
    },
    {fallbackMessage: "Erreur lors de la mise à jour de l'entrée"}
  );
}

// DELETE: Remove entry
export async function deleteManualStatEntry(
  id: string,
  entryId: string,
  ssr = false
): Promise<{success: boolean}> {
  await requestJson<{message?: string}>(
    `${getApiBase(ssr)}/manual-stats/${id}/entries/${entryId}`,
    {
      method: 'DELETE',
      credentials: ssr ? 'omit' : 'include',
    },
    {fallbackMessage: "Erreur lors de la suppression de l'entrée"}
  );
  return {success: true};
}
