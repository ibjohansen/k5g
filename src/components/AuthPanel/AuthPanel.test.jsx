import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AuthPanel } from './AuthPanel.jsx';

vi.mock('../../services/auth/useAuth.js', () => ({
  useAuth: () => ({
    user: null,
    status: 'ready',
    error: null,
    isAuthConfigured: false,
    signInWithGoogle: vi.fn(),
    signInWithFacebook: vi.fn(),
    signOut: vi.fn(),
  }),
}));

describe('AuthPanel', () => {
  it('shows disabled login buttons when Firebase is not configured', () => {
    render(<AuthPanel />);

    expect(screen.getByRole('button', { name: /google/i })).toBeDisabled();
    expect(screen.getByText(/firebase er ikke konfigurert/i)).toBeInTheDocument();
  });
});
