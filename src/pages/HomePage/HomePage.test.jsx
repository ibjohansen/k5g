import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { HomePage } from './HomePage.jsx';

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

describe('HomePage', () => {
  it('renders public K5G information', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: 'K5G' })).toBeInTheDocument();
    expect(screen.getAllByText(/Kirkehaugsveien 5G/).length).toBeGreaterThan(0);
    expect(screen.getAllByText('post@k5g.no').length).toBeGreaterThan(0);
    expect(screen.getByText(/Ib, Stine, Sofie, Kokos/)).toBeInTheDocument();
  });
});
