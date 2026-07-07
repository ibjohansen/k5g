# API-plassholder

GitHub Pages kan ikke kjore egne serverfunksjoner. Denne mappen er derfor et forslag til en liten separat Cloudflare Worker som kan bli `https://api.k5g.no` senere.

Du trenger ikke dette for forste versjon av nettsiden.

Mulig neste steg senere:

1. Opprett Cloudflare-konto og legg til `k5g.no`.
2. Opprett Worker-prosjekt.
3. Flytt innholdet fra `api/cloudflare-worker` til Worker-prosjektet.
4. Sett `VITE_API_BASE_URL=https://api.k5g.no` i GitHub Actions secrets/environment når API-et er klart.
