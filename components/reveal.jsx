'use client';

import { useEffect, useRef } from 'react';

export default function Reveal({ children, className }) {
  const ref = useRef(null);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches || !('IntersectionObserver' in window)) return;

    const group = ref.current;
    const observer = new IntersectionObserver(([entry]) => {
      group.dataset.reveal = entry.isIntersecting ? 'visible' : 'pending';
    });

    if (group.getBoundingClientRect().top >= window.innerHeight) {
      group.dataset.reveal = 'pending';
    }
    observer.observe(group);

    return () => {
      observer.disconnect();
      delete group.dataset.reveal;
    };
  }, []);

  return <div className={className} ref={ref}>{children}</div>;
}
