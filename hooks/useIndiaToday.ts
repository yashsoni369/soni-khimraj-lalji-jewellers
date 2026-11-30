import { useSyncExternalStore } from 'react';
import { todayInIndia } from '@/lib/goldRate';

const CHECK_MS = 60 * 1000;

// Looks at the date every minute and when the visitor comes back. The snapshot is a string,
// so React only re-renders when the date itself changes.
function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, CHECK_MS);
  document.addEventListener('visibilitychange', onChange);
  window.addEventListener('pageshow', onChange);
  return () => {
    clearInterval(timer);
    document.removeEventListener('visibilitychange', onChange);
    window.removeEventListener('pageshow', onChange);
  };
}

const getSnapshot = () => todayInIndia();

/**
 * Today's date in India. The server and the first browser render both use `loaderToday`, so
 * they match; after that it is the browser's current India date.
 */
export const useIndiaToday = (loaderToday: string): string =>
  useSyncExternalStore(subscribe, getSnapshot, () => loaderToday);
