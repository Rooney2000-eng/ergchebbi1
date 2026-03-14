'use client';

import { useEffect } from 'react';

function makeSessionId() {
  return `sess_${Math.random().toString(36).slice(2)}_${Date.now().toString(36)}`;
}

export function AnalyticsTracker({ locale }: { locale: string }) {
  useEffect(() => {
    const storageKey = 'erg-chebbi-session-id';
    const sessionId = localStorage.getItem(storageKey) || makeSessionId();
    localStorage.setItem(storageKey, sessionId);

    void fetch('/api/track/session/start', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionId,
        locale,
        landingPage: window.location.href,
        referrer: document.referrer,
        userAgent: navigator.userAgent,
      }),
    });

    const handleUnload = () => {
      navigator.sendBeacon(
        '/api/track/session/end',
        new Blob([JSON.stringify({ sessionId, endedAt: new Date().toISOString() })], {
          type: 'application/json',
        }),
      );
    };

    window.addEventListener('beforeunload', handleUnload);
    return () => window.removeEventListener('beforeunload', handleUnload);
  }, [locale]);

  return null;
}
