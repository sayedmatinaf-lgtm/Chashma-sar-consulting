import { useEffect, type RefObject } from 'react';

export function useViewportMotion(main: RefObject<HTMLElement | null>, route: string) {
  useEffect(() => {
    const page = main.current;
    if (!page || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute('data-revealed', '');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });

    for (const target of page.querySelectorAll('h1, h2, h2 ~ p:first-of-type, [data-reveal], [data-stagger]')) {
      if (!target.hasAttribute('data-revealed')) observer.observe(target);
    }

    return () => observer.disconnect();
  }, [main, route]);
}
