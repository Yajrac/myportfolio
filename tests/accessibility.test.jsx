import { render } from '@testing-library/react';
import axe from 'axe-core';
import { MemoryRouter } from 'react-router-dom';
import App from '../src/App.jsx';
import { projects } from '../src/data/projects.js';

const paths = ['/', '/missing', ...projects.map(({ slug }) => `/projects/${slug}`)];

test.each(paths)('%s has no axe violations', async (path) => {
  const { container } = render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
  // jsdom has no layout, so contrast is covered by contrast.test.js instead.
  const { violations } = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
  expect(violations.map(({ id, nodes }) => `${id}: ${nodes[0].html}`)).toEqual([]);
});
