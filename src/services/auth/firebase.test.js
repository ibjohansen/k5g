import { describe, expect, it } from 'vitest';
import { hasFirebaseConfig } from './firebase.js';

describe('hasFirebaseConfig', () => {
  it('requires the Firebase values needed for browser auth', () => {
    expect(
      hasFirebaseConfig({
        apiKey: 'key',
        authDomain: 'example.firebaseapp.com',
        projectId: 'example',
        appId: 'app',
      }),
    ).toBe(true);

    expect(hasFirebaseConfig({ apiKey: 'key' })).toBe(false);
  });
});
