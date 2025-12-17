'use client';

import { useEffect } from 'react';
import { trackVisit } from '@/app/actions';

export function PageViewTracker() {
  useEffect(() => {
    // We only want to track the visit once on initial client-side load.
    trackVisit();
  }, []);

  return null;
}
