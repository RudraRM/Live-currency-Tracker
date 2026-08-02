import { useEffect, useRef, useState } from 'react';
import { animate } from 'framer-motion';

/**
 * Smoothly tweens a displayed number toward `target` whenever it changes,
 * used to give the converted-amount output a "live counter" feel.
 */
export function useAnimatedNumber(target: number, durationSeconds = 0.6): number {
  const [display, setDisplay] = useState(target);
  const previous = useRef(target);

  useEffect(() => {
    const controls = animate(previous.current, target, {
      duration: durationSeconds,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (value) => setDisplay(value),
    });
    previous.current = target;
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  return display;
}
