import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

// Scrolls to #sections, and moves focus to the heading when the page changes.
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    const pageChanged = previousPath.current !== pathname;
    previousPath.current = pathname;

    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else if (pageChanged) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.querySelector('main h1')?.focus({ preventScroll: true });
    }
  }, [pathname, hash, key]);

  return null;
}
