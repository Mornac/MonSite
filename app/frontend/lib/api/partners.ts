// lib/api/partner.ts
import {requestJson} from './request';

// ----------------------------
// Interfaces
// ----------------------------
export interface CreatePartnerDto {
  companyName: string;
  logoUrl: string;
  name?: string;
  email?: string;
  phoneNumber?: string;
}

export interface PartnerDto {
  id: string;
  companyName: string;
  logoUrl: string;
  name?: string | null;
  email?: string | null;
  phoneNumber?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

// ----------------------------
// Gestion des URLs API
// ----------------------------
function getApiBase(ssr: boolean) {
  return ssr
    ? process.env.API_BASE_SSR || 'http://backend:3001/api'
    : process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:3001/api';
}

// ----------------------------
// CREATE Partner
// ----------------------------
export async function createPartner(
  partner: CreatePartnerDto,
  ssr = false
): Promise<PartnerDto> {
  return requestJson<PartnerDto>(
    `${getApiBase(ssr)}/partners`,
    {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      credentials: ssr ? 'omit' : 'include',
      body: JSON.stringify(partner),
    },
    {fallbackMessage: 'Erreur lors de la création du partenaire'}
  );
}

// ----------------------------
// GET All Partners
// ----------------------------
export async function getPartners(ssr = false): Promise<PartnerDto[]> {
  return requestJson<PartnerDto[]>(
    `${getApiBase(ssr)}/partners`,
    {
      method: 'GET',
      cache: ssr ? 'no-store' : 'default',
      credentials: ssr ? 'omit' : 'include',
    },
    {fallbackMessage: 'Erreur lors de la récupération des partenaires'}
  );
}

// ----------------------------
// GET Partner by ID
// ----------------------------
export async function getPartnerById(
  id: string,
  ssr = false
): Promise<PartnerDto> {
  return requestJson<PartnerDto>(
    `${getApiBase(ssr)}/partners/${id}`,
    {
      method: 'GET',
      credentials: ssr ? 'omit' : 'include',
    },
    {fallbackMessage: 'Partenaire non trouvé'}
  );
}

// ----------------------------
// UPDATE Partner (PUT)
// ----------------------------
export async function updatePartner(
  id: string,
  dto: Partial<CreatePartnerDto>,
  ssr = false
): Promise<PartnerDto> {
  return requestJson<PartnerDto>(
    `${getApiBase(ssr)}/partners/${id}`,
    {
      method: 'PUT',
      headers: {'Content-Type': 'application/json'},
      credentials: ssr ? 'omit' : 'include',
      body: JSON.stringify(dto),
    },
    {fallbackMessage: 'Erreur lors de la mise à jour du partenaire'}
  );
}

// ----------------------------
// DELETE Partner
// ----------------------------
export async function deletePartner(id: string, ssr = false) {
  return requestJson<{message?: string}>(
    `${getApiBase(ssr)}/partners/${id}`,
    {
      method: 'DELETE',
      credentials: ssr ? 'omit' : 'include',
    },
    {fallbackMessage: 'Erreur lors de la suppression du partenaire'}
  );
}
