import { createContext } from 'react';

export const AuthContext = createContext({
  user: null,
  status: 'loading',
  error: null,
  isAuthConfigured: false,
  signInWithGoogle: async () => {},
  signInWithFacebook: async () => {},
  signOut: async () => {},
});
