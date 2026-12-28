import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';

// jsdom does not implement scrolling or animations.
Element.prototype.scrollIntoView = vi.fn();
window.scrollTo = vi.fn();
Element.prototype.animate = vi.fn();
