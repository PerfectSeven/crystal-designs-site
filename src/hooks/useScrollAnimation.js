import { useEffect } from 'react';

export default function useScrollAnimation(refs, options = {}) {
  useEffect(() => {
    if (!refs) return;

    const allRefs = Array.isArray(refs) ? refs : [refs];

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            allRefs.forEach((ref, index) => {
              if (ref.current) {
                const delay = options.stagger ? index * options.stagger : 0;
                setTimeout(() => {
                  ref.current.classList.add('show');
                }, delay);
              }
            });

            if (!options.repeat) {
              observer.unobserve(entry.target);
            }
          }
        });
      },
      { threshold: options.threshold || 0.2 }
    );

    allRefs.forEach(ref => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, [refs, options]);
}
