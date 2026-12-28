# CV online

CV-ul meu ca pagină web, în română (`/`), engleză (`/en/`) și rusă (`/ru/`).

Angular cu prerendering: toate paginile sunt generate ca HTML la build, deci pot fi găzduite static, pe GitHub Pages. Animațiile folosesc GSAP, încărcat separat și doar dacă vizitatorul nu a cerut mișcare redusă.

## Comenzi

```bash
npm install
npm start        # http://localhost:4200
npm test
npm run build    # rezultatul: dist/cv-online/browser
```

## Structura

- `src/app/content` – textele, câte un fișier pentru fiecare limbă
- `src/app/cv-page` – pagina și secțiunile ei
- `src/app/cv-file` – pagina care deschide CV-ul în PDF (`/cv/`, `/en/cv/`, `/ru/cv/`)
- `src/app/skillmap` – pagina despre proiectul SkillMap (`/skillmap/`, `/en/skillmap/`, `/ru/skillmap/`)
- `src/app/motion` – animațiile
- `src/app/core/seo.ts` – titlul, descrierea, hreflang și datele structurate
- `src/app/site.ts` – adresa site-ului, emailul, linkurile și serviciul pentru formular
- `public` – poza, CV-urile în PDF, sitemap și robots.txt

La fiecare push pe `main`, `.github/workflows/deploy.yml` rulează testele și publică pagina.
