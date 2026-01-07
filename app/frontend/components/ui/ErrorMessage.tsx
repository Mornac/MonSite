'use client';

import {cn} from '@/lib/utils/cn';

interface ErrorMessageProps {
  message?: string | null;
  className?: string;
}

export default function ErrorMessage({message, className}: ErrorMessageProps) {
  if (!message) return null;

  return (
    <p className={cn('text-red-500 text-sm', className)}>
      {message}
    </p>
  );
}
