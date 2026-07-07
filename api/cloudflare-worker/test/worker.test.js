import { describe, expect, it } from 'vitest';
import { routeRequest } from '../src/worker.js';

describe('worker routes', () => {
  it('returns health status', async () => {
    const response = routeRequest(new Request('https://api.k5g.no/health'));
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.ok).toBe(true);
  });

  it('protects private endpoint', async () => {
    const response = routeRequest(new Request('https://api.k5g.no/private/sofie'));
    const data = await response.json();

    expect(response.status).toBe(401);
    expect(data.error).toBe('Missing bearer token');
  });
});
