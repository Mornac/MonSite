import {NextResponse} from 'next/server';
import type {NextRequest} from 'next/server';

function base64UrlToUint8Array(segment: string) {
  const base64 = segment.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);

  if (typeof atob === 'function') {
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }

  return Uint8Array.from(Buffer.from(padded, 'base64'));
}

function decodeBase64Url(segment: string) {
  const base64 = segment.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);

  if (typeof atob === 'function') {
    return decodeURIComponent(
      atob(padded)
        .split('')
        .map((c) => `%${`00${c.charCodeAt(0).toString(16)}`.slice(-2)}`)
        .join('')
    );
  }

  return Buffer.from(padded, 'base64').toString('utf-8');
}

function decodeJwtPayload(token: string) {
  try {
    const parts = token.split('.');
    if (parts.length < 2) return null;
    const payload = decodeBase64Url(parts[1]);
    return JSON.parse(payload);
  } catch {
    return null;
  }
}

async function verifyJwtSignature(token: string, secret: string) {
  const parts = token.split('.');
  if (parts.length !== 3) return false;

  if (typeof crypto === 'undefined' || !crypto.subtle) {
    return false;
  }

  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    {name: 'HMAC', hash: 'SHA-256'},
    false,
    ['verify']
  );

  const data = encoder.encode(`${parts[0]}.${parts[1]}`);
  const signature = base64UrlToUint8Array(parts[2]);
  return crypto.subtle.verify('HMAC', key, signature, data);
}

export async function middleware(req: NextRequest) {
  const {pathname} = req.nextUrl;
  const COOKIE_NAME = 'auth_token';
  const token = req.cookies.get(COOKIE_NAME)?.value;

  // --- Public routes (accessible without authentication)
  const PUBLIC_PATHS = ['/', '/auth/login', '/auth/register', '/favicon.ico'];
  const isPublic = PUBLIC_PATHS.includes(pathname);

  // --- Verify token signature before trusting payload
  const jwtSecret = process.env.JWT_SECRET ?? '';
  const isTokenValid =
    Boolean(token) && Boolean(jwtSecret)
      ? await verifyJwtSignature(token as string, jwtSecret)
      : false;
  const hasValidToken = Boolean(token) && isTokenValid;
  const payload = hasValidToken && token ? decodeJwtPayload(token) : null;
  const role = payload?.role?.toLowerCase?.();

  // --- Case 1: No token and trying to access a protected route
  if (!hasValidToken && pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/', req.url));
  }

  // --- Case 2: Authenticated user on public page → ALLOWED (no redirect)
  // We allow users to stay on '/' even if logged in
  if (hasValidToken && isPublic) {
    return NextResponse.next();
  }

  // --- Case 3: Restrict dashboard access based on role
  if (pathname.startsWith('/dashboard/admin') && role !== 'admin') {
    return NextResponse.redirect(new URL('/', req.url));
  }

  if (pathname.startsWith('/dashboard/beneficiary') && role !== 'beneficiary') {
    return NextResponse.redirect(new URL('/', req.url));
  }

  // --- Default: allow request
  return NextResponse.next();
}
// --- Apply middleware to selected routes
export const config = {
  matcher: ['/dashboard/:path*', '/', '/auth/login', '/auth/register'],
};
