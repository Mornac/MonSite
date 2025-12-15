// app/dashboard/layout.tsx
'use client';

import {useEffect, useState, ReactNode} from 'react';
import {useRouter} from 'next/navigation';
import HeaderDashboard from '../../../components/dashboard/HeaderDashboard';
import {fetchUser} from '@/lib/api/auth';

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({children}: DashboardLayoutProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function verifyAccess() {
      try {
        const data = await fetchUser();
        const role = data?.user?.role?.toLowerCase?.();
        if (role === 'beneficiary') {
          if (!cancelled) setLoading(false);
          return;
        }
      } catch (err) {
        console.error('Erreur vérification bénéficiaire:', err);
      }
      if (!cancelled) router.replace('/login');
    }

    verifyAccess();
    return () => {
      cancelled = true;
    };
  }, [router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-lg text-gray-500">Chargement du dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header du dashboard bénéficiaire */}
      <HeaderDashboard />

      {/* Contenu principal */}
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
