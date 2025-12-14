'use client';

import {useEffect, useState} from 'react';
import {
  getTestimonials,
  type TestimonialDto,
} from '@/lib/api/testimonials';

export function useTestimonials(limit?: number, published = true) {
  const [testimonials, setTestimonials] = useState<TestimonialDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function fetchTestimonials() {
      setLoading(true);
      try {
        const data = await getTestimonials(
          {
            limit,
            published,
          },
          false,
        );
        if (active) setTestimonials(data);
      } catch (err) {
        if (err instanceof Error) setError(err.message);
        else setError('Erreur inconnue');
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchTestimonials();
    return () => {
      active = false;
    };
  }, [limit, published]);

  return {testimonials, loading, error};
}
