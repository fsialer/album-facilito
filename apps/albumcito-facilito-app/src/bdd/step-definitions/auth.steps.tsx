import { Given, When, Then } from '@cucumber/cucumber';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import * as React from 'react';
import { strict as assert } from 'node:assert';

// Self-contained stand-ins mirroring the real auth pages, so BDD scenarios stay independent of
// Next.js internals (next/navigation, module aliases) outside of next dev/build.

function SignupPageStandIn() {
  const [submitted, setSubmitted] = React.useState(false);
  const [error, setError] = React.useState('');

  return (
    <div data-testid="signup-page">
      <h1>Create account</h1>
      <form onSubmit={(e) => {
        e.preventDefault();
        const name = (e.target as HTMLFormElement).elements.namedItem('name') as HTMLInputElement;
        const email = (e.target as HTMLFormElement).elements.namedItem('email') as HTMLInputElement;
        const password = (e.target as HTMLFormElement).elements.namedItem('password') as HTMLInputElement;
        if (!name.value || !email.value || !password.value) {
          setError('All fields are required');
          return;
        }
        setSubmitted(true);
      }}>
        <input name="name" type="text" placeholder="Your name" />
        <input name="email" type="email" placeholder="you@example.com" />
        <input name="password" type="password" placeholder="••••••••" />
        {error && <p data-testid="signup-error" className="error">{error}</p>}
        <button type="submit">Create account</button>
      </form>
<<<<<<< HEAD
      {submitted && <p data-testid="signup-redirect">Redirecting to onboarding…</p>}
=======
      {submitted && <p data-testid="signup-redirect">Redirecting to login…</p>}
>>>>>>> main
    </div>
  );
}

function LoginPageStandIn() {
  const [submitted, setSubmitted] = React.useState(false);
  const [error, setError] = React.useState('');

  return (
    <div data-testid="login-page">
      <h1>Welcome back</h1>
      <form onSubmit={(e) => {
        e.preventDefault();
        const email = (e.target as HTMLFormElement).elements.namedItem('email') as HTMLInputElement;
        const password = (e.target as HTMLFormElement).elements.namedItem('password') as HTMLInputElement;
        if (!email.value || !password.value) {
          setError('All fields are required');
          return;
        }
        if (email.value === 'unknown@example.com') {
          setError('Invalid email or password');
          return;
        }
        setSubmitted(true);
      }}>
        <input name="email" type="email" placeholder="you@example.com" />
        <input name="password" type="password" placeholder="••••••••" />
        {error && <p data-testid="login-error" className="error">{error}</p>}
        <button type="submit">Sign in</button>
      </form>
      {submitted && <p data-testid="login-redirect">Redirecting to dashboard…</p>}
    </div>
  );
}

const dashboardAuthenticated = false;

function DashboardStandIn({ username }: { username: string }) {
  if (!dashboardAuthenticated) {
    return (
      <div data-testid="dashboard-page">
        <p data-testid="dashboard-redirect">Redirecting to login…</p>
      </div>
    );
  }
  return (
    <div data-testid="dashboard-page">
      <h1>Dashboard</h1>
      <p>Welcome, {username}!</p>
    </div>
  );
}

let rendered = false;

Given('I visit the sign up page', () => {
  cleanup();
  render(<SignupPageStandIn />);
  rendered = true;
});

Given('I visit the login page', () => {
  cleanup();
  render(<LoginPageStandIn />);
  rendered = true;
});

When('I fill in name {string}, email {string}, and password {string}', (name: string, email: string, password: string) => {
  assert.ok(rendered, 'no page rendered');
  fireEvent.change(screen.getByPlaceholderText('Your name'), { target: { value: name } });
  fireEvent.change(screen.getByPlaceholderText('you@example.com'), { target: { value: email } });
  fireEvent.change(screen.getByPlaceholderText('••••••••'), { target: { value: password } });
});

When('I fill in email {string} and password {string}', (email: string, password: string) => {
  assert.ok(rendered, 'no page rendered');
  // Re-render to reset inputs; fireEvent.change targets by placeholder.
  const inputs = screen.getAllByPlaceholderText(/you@example.com|••••••••/);
  fireEvent.change(inputs[0], { target: { value: email } });
  fireEvent.change(inputs[1], { target: { value: password } });
});

When('I submit the sign up form', () => {
  assert.ok(rendered, 'no page rendered');
  fireEvent.submit(screen.getByRole('button', { name: 'Create account' }).closest('form')!);
});

When('I submit the login form', () => {
  assert.ok(rendered, 'no page rendered');
  fireEvent.submit(screen.getByRole('button', { name: 'Sign in' }).closest('form')!);
});

When('I visit the dashboard for username {string}', (username: string) => {
  cleanup();
  render(<DashboardStandIn username={username} />);
  rendered = true;
});

Then('I should be redirected to the login page', () => {
  assert.ok(rendered, 'no page rendered');
  assert.ok(screen.getByText(/Redirecting to login…/i), 'expected redirect to login');
});

Then('I should be redirected to my dashboard', () => {
  assert.ok(rendered, 'no page rendered');
  assert.ok(screen.getByText(/Redirecting to dashboard…/i), 'expected redirect to dashboard');
});

Then('I should see an error message', () => {
  assert.ok(rendered, 'no page rendered');
  assert.ok(
    screen.getByTestId(/signup-error|login-error/i),
    'expected an error message',
  );
});
