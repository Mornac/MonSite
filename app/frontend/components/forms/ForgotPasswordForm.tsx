'use client';

import * as React from 'react';
import {Button} from '../ui/button';
import {cn} from '@/lib/utils/cn';
import {forgotPassword} from '@/lib/api/auth';
import ErrorMessage from '@/components/ui/ErrorMessage';
import {getErrorMessage} from '@/lib/utils/getErrorMessage';

export default function ForgotPasswordForm() {
  const [email, setEmail] = React.useState('');
  const [error, setError] = React.useState<string | null>(null);
  const [message, setMessage] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);

    try {
      const response = await forgotPassword(email);
      setMessage(response.message);
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Impossible d'envoyer l'email"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div className="flex flex-col">
        <label htmlFor="email" className="text-sm font-medium text-text">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="votre@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={cn(
            'mt-1 px-3 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary'
          )}
          required
        />
      </div>

      <ErrorMessage message={error} />
      {message && <p className="text-green-600 text-sm">{message}</p>}

      <Button
        type="submit"
        variant="default"
        className="w-full"
        disabled={loading}
      >
        {loading ? 'Envoi...' : 'Envoyer le lien de réinitialisation'}
      </Button>

      <p className="text-center text-sm">
        Vous avez déjà un compte ?{' '}
        <a href="/login" className="text-primary hover:underline">
          Se connecter
        </a>
      </p>
    </form>
  );
}
