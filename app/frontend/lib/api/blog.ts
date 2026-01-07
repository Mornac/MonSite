import {getBrowserApiBase, getServerApiBase} from './url';
import {requestJson} from './request';

export interface CreateBlogDto {
  title: string;
  content: string;
  coverImageUrl?: string;
  mediaUrl?: string;
  mediaType?: 'IMAGE' | 'VIDEO';
  excerpt?: string;
  published?: boolean;
}

export interface BlogDto {
  id: string;
  title: string;
  slug: string;
  content: string;
  coverImageUrl?: string | null;
  mediaUrl?: string | null;
  mediaType?: 'IMAGE' | 'VIDEO' | null;
  excerpt?: string | null;
  published: boolean;
  publishedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

// ----------------------------
// URL API management
// ----------------------------

function getApiBase(ssr: boolean) {
  return ssr ? getServerApiBase() : getBrowserApiBase();
}

// ----------------------------
// Create Blog
// ----------------------------
export async function createBlog(blog: CreateBlogDto, ssr = false) {
  return requestJson<BlogDto>(
    `${getApiBase(ssr)}/blogs`,
    {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      // On SSR side, cookie can't kepped
      credentials: ssr ? 'omit' : 'include',
      body: JSON.stringify(blog),
    },
    {fallbackMessage: 'Erreur lors de la création du blog'}
  );
}

// ----------------------------
// GET All Blogs
// ----------------------------
export async function getBlogs(ssr = false): Promise<BlogDto[]> {
  return requestJson<BlogDto[]>(
    `${getApiBase(ssr)}/blogs`,
    {
      method: 'GET',
      cache: ssr ? 'no-store' : 'default',
      credentials: ssr ? 'omit' : 'include',
    },
    {fallbackMessage: 'Erreur lors de la récupération des blogs'}
  );
}

// ----------------------------
// GET Blog by ID
// ----------------------------
export async function getBlogById(id: string, ssr = false): Promise<BlogDto> {
  return requestJson<BlogDto>(
    `${getApiBase(ssr)}/blogs/${id}`,
    {
      method: 'GET',
      credentials: ssr ? 'omit' : 'include',
    },
    {fallbackMessage: 'Blog non trouvé'}
  );
}

// ----------------------------
// GET Blog by Slug
// ----------------------------
export async function getBlogBySlug(
  slug: string,
  ssr = true
): Promise<BlogDto> {
  return requestJson<BlogDto>(
    `${getApiBase(ssr)}/blogs/slug/${slug}`,
    {
      method: 'GET',
      credentials: ssr ? 'omit' : 'include',
    },
    {fallbackMessage: 'Blog non trouvé'}
  );
}

// ----------------------------
// GET Published Blogs (for public site)
// ----------------------------
export async function getPublishedBlogs(ssr = false): Promise<BlogDto[]> {
  return requestJson<BlogDto[]>(
    `${getApiBase(ssr)}/blogs/public`,
    {
      method: 'GET',
      cache: ssr ? 'no-store' : 'default',
      credentials: ssr ? 'omit' : 'include',
    },
    {fallbackMessage: 'Erreur lors de la récupération des blogs publiés'}
  );
}

// ----------------------------
// PATCH Blog
// ----------------------------
export async function patchBlog(
  id: string,
  dto: Partial<CreateBlogDto>,
  ssr = false
) {
  return requestJson<BlogDto>(
    `${getApiBase(ssr)}/blogs/${id}`,
    {
      method: 'PATCH',
      headers: {'Content-Type': 'application/json'},
      credentials: ssr ? 'omit' : 'include',
      body: JSON.stringify(dto),
    },
    {fallbackMessage: 'Erreur lors de la mise à jour du blog'}
  );
}

// ----------------------------
// DELETE Blog
// ----------------------------
export async function deleteBlog(id: string, ssr = false) {
  return requestJson<{message?: string}>(
    `${getApiBase(ssr)}/blogs/${id}`,
    {
      method: 'DELETE',
      credentials: ssr ? 'omit' : 'include',
    },
    {fallbackMessage: 'Erreur lors de la suppression du blog'}
  );
}
