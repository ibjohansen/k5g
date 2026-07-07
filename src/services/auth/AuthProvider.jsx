import { useCallback, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signOut as firebaseSignOut } from 'firebase/auth';
import { AuthContext } from './AuthContext.js';
import { getFirebaseAuth, hasFirebaseConfig, signInWithProvider } from './firebase.js';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState(null);
  const isAuthConfigured = hasFirebaseConfig();

  useEffect(() => {
    const auth = getFirebaseAuth();

    if (!auth) {
      setStatus('ready');
      return undefined;
    }

    return onAuthStateChanged(
      auth,
      (nextUser) => {
        setUser(nextUser);
        setStatus('ready');
      },
      (nextError) => {
        setError(nextError.message);
        setStatus('ready');
      },
    );
  }, []);

  const handleSignIn = useCallback(async (providerName) => {
    setError(null);
    try {
      await signInWithProvider(providerName);
    } catch (nextError) {
      setError(nextError.message);
    }
  }, []);

  const handleSignOut = useCallback(async () => {
    const auth = getFirebaseAuth();
    if (!auth) return;
    await firebaseSignOut(auth);
  }, []);

  const value = useMemo(
    () => ({
      user,
      status,
      error,
      isAuthConfigured,
      signInWithGoogle: () => handleSignIn('google'),
      signInWithFacebook: () => handleSignIn('facebook'),
      signOut: handleSignOut,
    }),
    [error, handleSignIn, handleSignOut, isAuthConfigured, status, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
