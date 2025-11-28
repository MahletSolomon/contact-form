import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from './App';

const fillField = (labelText, value) => {
  const field = screen.getByLabelText(labelText);
  fireEvent.input(field, { target: { value } });
};

test('shows required errors when submitting without input', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: /send message/i }));

  expect(screen.getByText(/name is required/i)).toBeInTheDocument();
  expect(screen.getByText(/email is required/i)).toBeInTheDocument();
  expect(screen.getByText(/message is required/i)).toBeInTheDocument();
});

test('validates email format before submission', () => {
  render(<App />);

  fillField(/name/i, 'Jane Doe');
  fillField(/message/i, 'Need some help.');
  fillField(/email/i, 'invalid-email');

  fireEvent.click(screen.getByRole('button', { name: /send message/i }));

  expect(
    screen.getByText(/please enter a valid email address/i)
  ).toBeInTheDocument();
});

test('submits successfully with valid data', async () => {
  render(<App />);

  fillField(/name/i, 'Jane Doe');
  fillField(/email/i, 'jane@example.com');
  fillField(/message/i, 'Following up on our chat.');

  fireEvent.click(screen.getByRole('button', { name: /send message/i }));

  await waitFor(() =>
    expect(
      screen.getByText(/thanks for reaching out/i)
    ).toBeInTheDocument()
  );
});
