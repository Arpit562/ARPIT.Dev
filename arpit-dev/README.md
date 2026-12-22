# THE IMPOSSIBLE ROOM — ARPIT.DEV

A multi-route portfolio experience set inside a procedural 3D architectural world. The home route remains a scroll-driven room journey; room navigation and in-scene doors link to individual pages.

## Development

```sh
npm install
npm run dev
```

## Validation

```sh
npm run lint
npm run build
```

## Portfolio data

- Add verified biography and contact information in `src/data/portfolio.js`.
- Add real technical skills in `src/data/skills.js`.
- Add project descriptions and actual GitHub/demo URLs in `src/data/projects.js`.
- Add verified milestones in `src/data/journey.js`.

These datasets are currently empty because no verified personal details, repositories, demos, or milestones were present in the existing project. No fake links are rendered.

The contact form POSTs JSON to `VITE_CONTACT_API_URL`. Until a real API URL is configured, its send button stays disabled and the form explicitly reports that no message can be delivered.

The room geometry, material maps, and environment reflections are generated in `src/three/`; no downloaded scene or 3D model is used.

## Routes

- `/` — full scroll-driven experience
- `/about`
- `/skills`
- `/projects`
- `/journey`
- `/contact`

The Vite development server and preview server provide SPA history fallback for direct route loads. Production hosting must also rewrite these paths to `index.html`.
