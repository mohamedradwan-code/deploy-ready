# Deploying to Netlify or Vercel

This project is configured as a Vite + React + TypeScript SPA.

## Build
```bash
npm install
npm run build
```
Outputs to `dist/`.

## Netlify
- Use this repo on Netlify.
- Build command: `npm run build`
- Publish directory: `dist`
- `_redirects` file is included to handle client-side routing.

## Vercel
- Just import the repo into Vercel.
- Vercel will detect Vite and run `npm run build` and serve `dist/`.
- `vercel.json` is included to route all paths to `index.html`.
