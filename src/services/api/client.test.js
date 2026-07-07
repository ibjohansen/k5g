import { describe, expect, it } from 'vitest';
import { getApiBaseUrl } from './client.js';

describe('getApiBaseUrl', () => {
  it('returns an empty string until an API has been configured', () => {
    expect(getApiBaseUrl()).toBe('');
  });
});
