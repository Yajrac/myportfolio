import { readFileSync } from 'node:fs';

const css = readFileSync('src/styles/variables.css', 'utf8');
const [lightCss, darkCss] = css.split(':root[data-theme="dark"]');
const readColors = (text) => Object.fromEntries([...text.matchAll(/--color-([\w-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]));
const themes = { light: readColors(lightCss), dark: readColors(darkCss) };

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const value = parseInt(hex.slice(i, i + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

// WCAG AA: 4.5 for text, 3 for control borders.
const pairs = [
  ['text', 'bg', 4.5],
  ['text', 'surface', 4.5],
  ['muted', 'bg', 4.5],
  ['muted', 'surface', 4.5],
  ['accent', 'bg', 4.5],
  ['accent', 'surface', 4.5],
  ['on-accent', 'accent', 4.5],
  ['error', 'bg', 4.5],
  ['control', 'bg', 3],
];

describe.each(Object.keys(themes))('%s theme', (theme) => {
  test.each(pairs)('%s on %s is at least %s:1', (front, back, minimum) => {
    expect(contrast(themes[theme][front], themes[theme][back])).toBeGreaterThanOrEqual(minimum);
  });
});
