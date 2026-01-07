'use client';

import {useMemo, useState} from 'react';
import {useSearchParams} from 'next/navigation';
import {Button} from '@/components/ui/button';
import {cn} from '@/lib/utils/cn';
import {resetPassword} from '@/lib/api/auth';
import {getErrorMessage} from '@/lib/utils/getErrorMessage';

type Status = 'idle' | 'success' | 'error';

export default function ResetPasswordClient() {
  const searchParams = useSearchParams();
  const token = useMemo(() => searchParams.get('token') ?? '', [searchParams]);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('idle');
    setMessage('');

    if (!token) {
      setStatus('error');
      setMessage('Lien de réinitialisation invalide.');
      return;
    }

    if (password.length < 8) {
      setStatus('error');
      setMessage('Le mot de passe doit contenir au moins 8 caractères.');
      return;
    }

    if (password !== confirmPassword) {
      setStatus('error');
      setMessage('Les mots de passe ne correspondent pas.');
      return;
    }

    setLoading(true);
    try {
      const response = await resetPassword(token, password);
      setStatus('success');
      setMessage(response.message);
    } catch (err: unknown) {
      setStatus('error');
      setMessage(getErrorMessage(err, 'Erreur lors de la réinitialisation'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg p-6">
      <div className="max-w-md w-full p-6 rounded-lg bg-white shadow-md">
        <h1 className="text-xl font-heading mb-4">
          Réinitialiser le mot de passe
        </h1>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="flex flex-col">
            <label htmlFor="password" className="text-sm font-medium text-text">
              Nouveau mot de passe
            </label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={cn(
                'mt-1 px-3 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary'
              )}
              required
            />
          </div>

          <div className="flex flex-col">
            <label
              htmlFor="confirmPassword"
              className="text-sm font-medium text-text"
            >
              Confirmer le mot de passe
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={cn(
                'mt-1 px-3 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary'
              )}
              required
            />
          </div>

          {status === 'error' && (
            <p className="text-red-500 text-sm">{message}</p>
          )}
          {status === 'success' && (
            <p className="text-green-600 text-sm">{message}</p>
          )}

          <Button
            type="submit"
            variant="default"
            className="w-full"
            disabled={loading}
          >
            {loading ? 'Mise à jour...' : 'Mettre à jour le mot de passe'}
          </Button>

          <p className="text-center text-sm">
            <a href="/login" className="text-primary hover:underline">
              Retour à la connexion
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
