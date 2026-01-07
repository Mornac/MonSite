'use client';

import {useEffect, useMemo, useState} from 'react';
import Link from 'next/link';
import {useSearchParams} from 'next/navigation';
import {verifyEmail} from '@/lib/api/auth';
import {getErrorMessage} from '@/lib/utils/getErrorMessage';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function VerifyEmailClient() {
  const searchParams = useSearchParams();
  const token = useMemo(() => searchParams.get('token') ?? '', [searchParams]);
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState<string>('');

  useEffect(() => {
    if (!token) {
      setStatus('error');
      setMessage('Lien de validation incomplet ou expiré.');
      return;
    }

    let cancelled = false;

    async function runVerification() {
      setStatus('loading');
      setMessage('');

      try {
        const response = await verifyEmail(token);
        if (cancelled) return;
        setStatus('success');
        setMessage(response.message || 'Votre adresse e-mail est confirmée.');
      } catch (err) {
        if (cancelled) return;
        setStatus('error');
        setMessage(
          getErrorMessage(err, 'Impossible de vérifier votre adresse e-mail.')
        );
      }
    }

    runVerification();
    return () => {
      cancelled = true;
    };
  }, [token]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg p-6">
      <div className="max-w-lg w-full p-6 rounded-lg bg-white shadow-md text-center">
        <h1 className="text-2xl font-heading mb-4">
          Vérification de votre e-mail
        </h1>

        {status === 'loading' && (
          <p className="text-gray-600">Validation en cours...</p>
        )}
        {status === 'success' && (
          <p className="text-green-600 font-medium">{message}</p>
        )}
        {status === 'error' && (
          <p className="text-red-500 font-medium">{message}</p>
        )}

        <div className="mt-6 flex justify-center gap-3">
          <Link
            href="/login"
            className="px-4 py-2 rounded-md bg-[var(--color-primary)] text-white"
          >
            Se connecter
          </Link>
          <Link
            href="/"
            className="px-4 py-2 rounded-md border border-gray-200 text-gray-700"
          >
            Retour à l'accueil
          </Link>
        </div>
      </div>
    </div>
  );
}
