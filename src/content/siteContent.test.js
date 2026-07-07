import { describe, expect, it } from 'vitest';
import { siteContent } from './siteContent.js';

describe('siteContent', () => {
  it('contains address and contact information', () => {
    expect(siteContent.contactEmail).toBe('post@k5g.no');
    expect(siteContent.address.street).toBe('Kirkehaugsveien 5G');
    expect(siteContent.residents).toContain('Kokos');
  });
});
