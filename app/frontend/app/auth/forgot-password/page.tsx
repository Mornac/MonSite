'use client';

import ForgotPasswordForm from '@/components/forms/ForgotPasswordForm';

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-bg p-6">
      <div className="max-w-md w-full p-6 rounded-lg bg-white shadow-md">
        <h1 className="text-xl font-heading mb-4">Mot de passe oublié</h1>
        <ForgotPasswordForm />
      </div>
    </div>
  );
}
