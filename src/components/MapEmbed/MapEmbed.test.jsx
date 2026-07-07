import { describe, expect, it } from 'vitest';
import { createOpenStreetMapLink, createOpenStreetMapUrl } from './MapEmbed.jsx';

describe('MapEmbed helpers', () => {
  it('creates encoded OpenStreetMap URLs', () => {
    const url = createOpenStreetMapUrl('Kirkehaugsveien 5G, Oslo');
    const link = createOpenStreetMapLink('Kirkehaugsveien 5G, Oslo');

    expect(url).toContain('Kirkehaugsveien%205G');
    expect(link).toContain('openstreetmap.org/search');
  });
});
