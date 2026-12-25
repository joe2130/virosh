# Virosh Consulting Services website

React 19, TypeScript, Vite, Tailwind CSS 4, Motion and React Router.

```bash
npm install
npm run dev       # local development
npm run build     # type-check, then build to dist/
npm run preview   # serve the production build
```

## Contact form

The form works in one of two ways, controlled by `VITE_CONTACT_ENDPOINT` (copy `.env.example` to `.env`):

- **Not set (default):** the form opens the visitor's email app with a message to sales@virosh.com filled in. The page says the enquiry is sent only once they press send.
- **Set:** the form sends a JSON `POST` with `name, email, phone, company, service, subject, message, website`. Any 2xx response shows the success state; anything else shows an error and keeps the visitor's text.

`website` is a honeypot field and should always be empty. The endpoint should reject requests that fill it, validate input again, rate-limit, and allow this site's origin (CORS). The value is built into public JavaScript, so never put a secret in it. The code is in `src/lib/contact.ts`.

## Deployment

Upload `dist/` to any static host. The build writes one HTML file per route with its own title, description, canonical URL and social tags, plus `sitemap.xml` and `404.html`. Set the host to serve `404.html` for unknown paths.

The site URL is `SITE_URL` in `src/data/seo.ts`. If it changes, also update `index.html` and `public/robots.txt`.

## Where to edit

| What | Where |
| --- | --- |
| Services, industries, company facts, menus | `src/data/` |
| Page titles and descriptions | `src/data/seo.ts` |
| Colours, fonts, type sizes | `src/index.css` |
| Service page copy | `src/pages/` |
| Photos (800px and 1600px WebP) | `src/assets/images/` |

Two colours differ from the original palette because the brief's values are too light for small text on off-white: `--color-brand-ink` (dark green) and `--color-muted` (grey).

## Assets

- `public/assets/virosh-logo.webp` is the original logo, unmodified. The `-color` and `-light` versions are derived from it: background removed, and recoloured green and white for dark surfaces.
- Photos are from Unsplash, under the Unsplash License, and are served locally.
