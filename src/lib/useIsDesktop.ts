'use client';

import { useEffect, useState } from 'react';

/**
 * Returns true only on desktop viewports with a fine pointer after hydration.
 * Keeps mobile/touch devices free of continuous scroll-linked parallax listeners.
 */
export function useIsDesktop(): boolean {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px) and (pointer: fine)');
    const update = () => setIsDesktop(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  return isDesktop;
}
