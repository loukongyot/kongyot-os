# Sukrutai Digital Hub

Modern Next.js App Router web app for Sukrutai School Chonburi.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Add or edit projects

Project data lives in `data/projects.ts`.

Each project has:

- `title`
- `description`
- `category`
- `owner`
- `status`
- `tags`
- `href`

No backend is connected yet. The app currently uses local TypeScript arrays so the school can add Google Forms, Google Sheets, dashboards, media links, and internal links later.
