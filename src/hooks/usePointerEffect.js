import { useEffect } from 'react';

const moveTo = (event) => `translate(${event.clientX}px, ${event.clientY}px)`;

// Moves the ring with the mouse. Touch has no effect.
// Does nothing for visitors who ask their device for reduced motion.
export default function usePointerEffect(ringRef) {
  useEffect(() => {
    const allowsMotion = window.matchMedia?.('(prefers-reduced-motion: no-preference)').matches;
    if (!allowsMotion) return undefined;

    const ring = ringRef.current;

    function handleMove(event) {
      if (event.pointerType !== 'mouse') return;
      const isFirstMove = !ring.dataset.state;
      ring.dataset.state = event.target.closest?.('a, button') ? 'active' : 'visible';
      ring.animate({ transform: moveTo(event) }, { duration: isFirstMove ? 0 : 180, easing: 'ease-out', fill: 'forwards' });
    }

    function handleLeave() {
      delete ring.dataset.state;
    }

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.documentElement.removeEventListener('pointerleave', handleLeave);
    };
  }, [ringRef]);
}
