import {Suspense} from 'react';
import ResetPasswordClient from './ResetPasswordClient';

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-bg p-6">
          <div className="max-w-md w-full p-6 rounded-lg bg-white shadow-md">
            <h1 className="text-xl font-heading mb-4">
              Réinitialiser le mot de passe
            </h1>
            <p className="text-gray-600">Chargement...</p>
          </div>
        </div>
      }
    >
      <ResetPasswordClient />
    </Suspense>
  );
}
