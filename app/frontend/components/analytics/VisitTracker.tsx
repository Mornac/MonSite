'use client';

import {useEffect} from 'react';
import {recordVisit} from '@/lib/api/stats';

export default function VisitTracker() {
  useEffect(() => {
    const visitedKey = 'lastVisit';
    const now = new Date();
    const lastVisitStr = localStorage.getItem(visitedKey);

    let shouldRecord = true;

    if (lastVisitStr) {
      const lastVisit = new Date(lastVisitStr);
      const diffMs = now.getTime() - lastVisit.getTime();
      const diffMinutes = diffMs / 1000 / 60;
      if (diffMinutes < 30) shouldRecord = false;
    }

    if (!shouldRecord) return;

    recordVisit()
      .then(() => {
        localStorage.setItem(visitedKey, now.toISOString());
      })
      .catch((err) =>
        console.error('Erreur en enregistrant la visite', err)
      );
  }, []);

  return null;
}
