import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import ContactForm from '../src/components/ContactForm/ContactForm.jsx';
import { buildMailto } from '../src/utils/mailto.js';

const endpoint = 'https://formspree.io/f/test';
const field = (name) => screen.getByRole('textbox', { name });
const submit = () => userEvent.click(screen.getByRole('button', { name: 'Send message' }));

async function fillAndSubmit() {
  await userEvent.type(field('Your name'), 'Ana');
  await userEvent.type(field('Your email'), 'ana@example.com');
  await userEvent.type(field('Message'), 'Hello');
  await submit();
}

afterEach(() => vi.unstubAllGlobals());

test('empty form shows errors, focuses the first field and sends nothing', async () => {
  const fetchMock = vi.fn();
  vi.stubGlobal('fetch', fetchMock);
  render(<ContactForm to="me@example.com" endpoint={endpoint} />);
  await submit();
  expect(field('Your name')).toHaveFocus();
  expect(field('Your name')).toHaveAccessibleDescription('Enter your name.');
  expect(field('Your email')).toHaveAccessibleDescription(/Enter an email address/);
  expect(field('Message')).toHaveAccessibleDescription('Enter a message.');
  expect(fetchMock).not.toHaveBeenCalled();
});

test('sends the message, confirms it and clears the form', async () => {
  const fetchMock = vi.fn().mockResolvedValue({ ok: true });
  vi.stubGlobal('fetch', fetchMock);
  render(<ContactForm to="me@example.com" endpoint={endpoint} />);
  await fillAndSubmit();
  expect(await screen.findByText(/Message sent/)).toBeInTheDocument();
  const [url, options] = fetchMock.mock.calls[0];
  expect(url).toBe(endpoint);
  expect(JSON.parse(options.body)).toEqual({ name: 'Ana', email: 'ana@example.com', message: 'Hello' });
  expect(field('Message')).toHaveValue('');
});

test.each([
  ['the service rejects it', () => Promise.resolve({ ok: false, status: 500 })],
  ['there is no connection', () => Promise.reject(new TypeError('Failed to fetch'))],
])('keeps the message when %s', async (_, response) => {
  vi.stubGlobal('fetch', vi.fn(response));
  render(<ContactForm to="me@example.com" endpoint={endpoint} />);
  await fillAndSubmit();
  expect(await screen.findByText(/was not sent/)).toBeInTheDocument();
  expect(field('Message')).toHaveValue('Hello');
});

test('without an endpoint, explains that the email app will open', () => {
  render(<ContactForm to="me@example.com" />);
  expect(screen.getByRole('status')).toHaveTextContent('Your email app will open');
  expect(screen.queryByRole('textbox', { name: 'Your email' })).not.toBeInTheDocument();
});

test('mail link keeps special characters and line breaks', () => {
  const url = new URL(buildMailto({ to: 'me@example.com', name: 'Ana & Ben', message: 'Hi?\n50% & más' }));
  expect(url.pathname).toBe('me@example.com');
  expect(url.searchParams.get('subject')).toBe('Portfolio message from Ana & Ben');
  expect(url.searchParams.get('body')).toBe('Hi?\r\n50% & más');
});
