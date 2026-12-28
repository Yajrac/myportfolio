import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../src/App.jsx';
import { contacts } from '../src/data/profile.js';
import { projects } from '../src/data/projects.js';

const renderAt = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

beforeEach(() => {
  localStorage.clear();
  delete document.documentElement.dataset.theme;
});

test('home shows every section and project', () => {
  renderAt('/');
  for (const name of ['About', 'Skills', 'Projects', 'Experience', 'Education', 'Contact']) {
    expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument();
  }
  for (const { title } of projects) {
    expect(screen.getByRole('heading', { level: 3, name: title })).toBeInTheDocument();
  }
});

test('opening a project shows its page and focuses the heading', async () => {
  renderAt('/');
  const { title } = projects[0];
  await userEvent.click(screen.getByRole('link', { name: `View details of ${title}` }));
  expect(screen.getByRole('heading', { level: 1, name: title })).toHaveFocus();
});

test.each(['/missing', '/projects/missing'])('%s shows the not found page', (path) => {
  renderAt(path);
  expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument();
});

test('theme toggle changes and saves the theme', async () => {
  renderAt('/');
  await userEvent.click(screen.getByRole('button', { name: 'Dark mode' }));
  expect(document.documentElement.dataset.theme).toBe('dark');
  expect(localStorage.getItem('theme')).toBe('dark');
  expect(screen.getByRole('button', { name: 'Light mode' })).toBeInTheDocument();
});

test('mobile menu opens, and closes after choosing a link', async () => {
  renderAt('/');
  await userEvent.click(screen.getByRole('button', { name: 'Menu' }));
  expect(screen.getByRole('button', { name: 'Close' })).toHaveAttribute('aria-expanded', 'true');
  await userEvent.click(screen.getByRole('link', { name: 'Skills' }));
  expect(screen.getByRole('button', { name: 'Menu' })).toHaveAttribute('aria-expanded', 'false');
});

test('copy email button copies the address and confirms it', async () => {
  const user = userEvent.setup();
  renderAt('/');
  await user.click(screen.getByRole('button', { name: 'Copy email' }));
  expect(await navigator.clipboard.readText()).toBe(contacts.find(({ copyLabel }) => copyLabel).text);
  expect(screen.getByText('Copied')).toBeInTheDocument();
});
