import { useSyncExternalStore } from 'react';

const query = '(prefers-reduced-motion: reduce)';

function getPreference() {
  return typeof window !== 'undefined' && (window.matchMedia?.(query).matches ?? false);
}

function subscribe(onChange: () => void) {
  const preference = window.matchMedia?.(query);
  preference?.addEventListener('change', onChange);
  return () => preference?.removeEventListener('change', onChange);
}

export function useReducedMotion() {
  return useSyncExternalStore(subscribe, getPreference, () => false);
}
