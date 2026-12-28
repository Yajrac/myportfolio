import { useEffect } from 'react';

const moveTo = (event) => `translate(${event.clientX}px, ${event.clientY}px)`;

// Moves the ring with the mouse and plays a tap effect for mouse, touch and pen.
// Does nothing for visitors who ask their device for reduced motion.
export default function usePointerEffect(ringRef, tapRef) {
  useEffect(() => {
    const allowsMotion = window.matchMedia?.('(prefers-reduced-motion: no-preference)').matches;
    if (!allowsMotion) return undefined;

    const ring = ringRef.current;
    const tap = tapRef.current;

    function handleMove(event) {
      if (event.pointerType !== 'mouse') return;
      const isFirstMove = !ring.dataset.state;
      ring.dataset.state = event.target.closest?.('a, button') ? 'active' : 'visible';
      ring.animate({ transform: moveTo(event) }, { duration: isFirstMove ? 0 : 180, easing: 'ease-out', fill: 'forwards' });
    }

    function handleDown(event) {
      const position = moveTo(event);
      tap.animate(
        [
          { transform: `${position} scale(0.3)`, opacity: 0.45 },
          { transform: `${position} scale(1)`, opacity: 0 },
        ],
        { duration: 400, easing: 'ease-out' },
      );
    }

    function handleLeave() {
      delete ring.dataset.state;
    }

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    document.documentElement.addEventListener('pointerleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      document.documentElement.removeEventListener('pointerleave', handleLeave);
    };
  }, [ringRef, tapRef]);
}
