import { useEffect, useState } from 'react';

const THRESHOLD = 0.15;

export default function useInView() {
  const [element, setElement] = useState(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (
          entry.isIntersecting &&
          entry.intersectionRatio >= THRESHOLD
        ) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      {
        threshold: THRESHOLD,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [element]);

  return { ref: setElement, isInView };
}