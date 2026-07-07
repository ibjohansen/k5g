import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { PrivateSection } from './PrivateSection.jsx';

vi.mock('../../services/auth/useAuth.js', () => ({
  useAuth: () => ({
    user: null,
    isAuthConfigured: true,
  }),
}));

describe('PrivateSection', () => {
  it('asks anonymous users to log in', () => {
    render(<PrivateSection title="Privat test">Hemmelig</PrivateSection>);

    expect(screen.getByText('Privat test')).toBeInTheDocument();
    expect(screen.getByText(/logg inn/i)).toBeInTheDocument();
    expect(screen.queryByText('Hemmelig')).not.toBeInTheDocument();
  });
});
