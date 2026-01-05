import {Suspense} from 'react';
import VerifyEmailClient from './VerifyEmailClient';

export default function VerifyEmailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-bg p-6">
          <div className="max-w-lg w-full p-6 rounded-lg bg-white shadow-md text-center">
            <h1 className="text-2xl font-heading mb-4">
              Vérification de votre e-mail
            </h1>
            <p className="text-gray-600">Chargement...</p>
          </div>
        </div>
      }
    >
      <VerifyEmailClient />
    </Suspense>
  );
}
