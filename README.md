# K5G.no

Forste versjon av K5G.no som React/Vite-app med JavaScript, CSS Modules, Firebase-klargjort innlogging, tester og GitHub Pages-deploy.

## Hva du far

- React + Vite + JavaScript
- React Router med `/` og `/sofie`
- CSS delt i tokens, global styling, utilities og komponent-CSS
- Klargjort Google/Facebook-login via Firebase Authentication
- OpenStreetMap-kart uten API-nokkel
- GitHub Actions-workflow for GitHub Pages
- Unit-tester med Vitest og React Testing Library
- E2E-tester med Playwright
- Valgfri Cloudflare Worker API-plassholder under `api/`

## Lokal kjøring

```bash
npm install
npm run dev
```

Åpne adressen Vite viser, vanligvis `http://localhost:5173`.

## Tester

```bash
npm run lint
npm run test
npm run build
npm run test:e2e
```

Playwright trenger nettlesere installert for e2e-testene:

```bash
npx playwright install
```

## Publisering på GitHub Pages

Dette prosjektet er laget for repoet `ibjohansen/K5G` og domenet `K5G.no`.

1. Pakk ut zip-filen lokalt.
2. Gå til GitHub-repoet `K5G`.
3. Velg **Add file -> Upload files**.
4. Dra inn alle filer og mapper fra den utpakkede prosjektmappen.
5. Commit til `main`.
6. Gå til **Settings -> Pages**.
7. Under **Build and deployment**, velg **Source: GitHub Actions**.
8. Gå til **Actions** og se at workflowen `Deploy K5G to GitHub Pages` kjører.
9. Når den er grønn, skal `https://K5G.no` vise den nye siden.

`public/CNAME` inneholder `K5G.no`, slik at custom domain blir med i builden.

## Viktig om Vite base-path

`vite.config.js` bruker:

```js
base: '/'
```

Det er riktig når siden publiseres på eget domene som `https://K5G.no`.

Hvis du midlertidig bruker GitHub Pages-URL-en `https://ibjohansen.github.io/K5G/`, endrer du til:

```js
base: '/K5G/'
```

## Bytte bilde av huset

Standardbildet ligger her:

```text
public/images/house-placeholder.svg
```

En enkel måte:

1. Legg ditt bilde i `public/images/house.jpg` eller `public/images/house.webp`.
2. Endre `houseImage` i `src/content/siteContent.js`:

```js
houseImage: '/images/house.webp',
```

## Redigere innhold

Mesteparten av felles innhold ligger i:

```text
src/content/siteContent.js
```

Sofie-siden ligger i:

```text
src/pages/SofiePage/SofiePage.jsx
src/pages/SofiePage/SofiePage.module.css
```

Forsiden ligger i:

```text
src/pages/HomePage/HomePage.jsx
src/pages/HomePage/HomePage.module.css
```

Designvariabler ligger i:

```text
src/styles/tokens.css
```

## Firebase Authentication

Innlogging er klargjort, men ikke aktivert før du fyller inn Firebase-konfigurasjon.

1. Opprett et Firebase-prosjekt.
2. Aktiver Authentication.
3. Aktiver Google provider.
4. Aktiver Facebook provider hvis du ønsker Facebook-login.
5. Legg til autoriserte domener, typisk:
   - `k5g.no`
   - `www.k5g.no` hvis du bruker det
   - `ibjohansen.github.io` hvis du tester GitHub Pages-URL-en
6. Kopier `.env.example` til `.env.local` lokalt og fyll inn verdiene.

Eksempel:

```bash
cp .env.example .env.local
```

På GitHub Actions må tilsvarende Vite-variabler legges inn som repository secrets eller variables og injiseres i workflowen hvis du vil bygge med innlogging aktivert i GitHub. For en første test kan du la Firebase stå tomt. Da deployer siden fint, men login-knappene er deaktivert.

## API / server-funksjoner

GitHub Pages hoster statiske filer, ikke serverkode. Derfor ligger det et valgfritt forslag under:

```text
api/cloudflare-worker
```

Dette kan bli et eget API senere, for eksempel `https://api.k5g.no`.

## Git etter opplasting

Når filene er lastet opp på GitHub, kan du koble deg på lokalt:

```bash
git clone https://github.com/ibjohansen/K5G.git
cd K5G
npm install
npm run dev
```

Etter endringer:

```bash
git status
git add .
git commit -m "Update K5G site"
git push
```


## Om package-lock

Denne forsteversjonen er levert uten `package-lock.json`, slik at du kan laste opp filene direkte og la GitHub Actions kjore `npm install`. Nar du senere kloner repoet og kjorer `npm install` lokalt, opprettes en lockfil som du gjerne kan committe. Da kan workflowen endres fra `npm install` til `npm ci`.
