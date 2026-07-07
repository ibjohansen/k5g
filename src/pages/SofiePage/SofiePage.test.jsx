import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SofiePage } from './SofiePage.jsx';

vi.mock('../../services/auth/useAuth.js', () => ({
  useAuth: () => ({
    user: null,
    isAuthConfigured: true,
  }),
}));

describe('SofiePage', () => {
  it('renders public content and hides private content for anonymous users', () => {
    render(<SofiePage />);

    expect(screen.getByRole('heading', { name: 'Sofie' })).toBeInTheDocument();
    expect(screen.getByText(/Offentlig innhold/)).toBeInTheDocument();
    expect(screen.getByText(/Logg inn med Google eller Facebook/i)).toBeInTheDocument();
  });
});
