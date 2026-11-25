import { useState, useEffect } from 'react';

// Custom Hook untuk animasi count-up
export default function useCountUp(target, duration = 1500) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    let lastUpdate = 0;
    let animationFrame;
    let currentValue = 0;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;

      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);

      // Jeda update semakin panjang menjelang akhir
      const interval = 20 + Math.pow(progress, 3) * 350;

      if (elapsed - lastUpdate >= interval || progress === 1) {
        const easedProgress = 1 - Math.pow(1 - progress, 3);

        currentValue = Math.floor(easedProgress * target);
        setCount(currentValue);

        lastUpdate = elapsed;
      }

      if (progress < 1) {
        animationFrame = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    animationFrame = requestAnimationFrame(step);

    return () => cancelAnimationFrame(animationFrame);
  }, [target, duration]);

  return count;
}
