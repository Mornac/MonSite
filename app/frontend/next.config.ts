import type {NextConfig} from 'next';
import type {RemotePattern} from 'next/dist/shared/lib/image-config';

const uploadPatterns: Array<
  Required<Pick<RemotePattern, 'protocol' | 'hostname' | 'pathname'>> &
    Partial<Pick<RemotePattern, 'port'>>
> = [
  {
    protocol: 'http',
    hostname: 'localhost',
    port: '3001',
    pathname: '/uploads/**',
  },
];

if (process.env.NEXT_PUBLIC_API_BASE) {
  try {
    const url = new URL(process.env.NEXT_PUBLIC_API_BASE);
    const basePath = url.pathname.replace(/\/$/, '');
    const prefix = basePath && basePath !== '/' ? basePath : '';
    const protocol = url.protocol.replace(':', '');
    if (protocol !== 'http' && protocol !== 'https') {
      throw new Error('Unsupported protocol');
    }
    uploadPatterns.push({
      protocol,
      hostname: url.hostname,
      port: url.port || undefined,
      pathname: `${prefix}/uploads/**`,
    });
  } catch {
    // ignore invalid URL, default localhost pattern remains
  }
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns: uploadPatterns,
    unoptimized: true,
  },
};

export default nextConfig;
