# Deepak Kumar Web Profile

Static portfolio web app built with Next.js and TypeScript for deployment on GitHub Pages.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in Chrome.

## Build for production

```bash
npm run build
```

The static export will be generated in `out/`.

## Deploy to GitHub Pages

1. Create a new GitHub repository.
2. Push this project to the `main` branch.
3. In GitHub repo settings, open `Pages`.
4. Set source to `GitHub Actions`.
5. Push again or run the `Deploy to GitHub Pages` workflow manually.

## Before publishing

- Replace placeholder GitHub and LinkedIn links in `data/profile.ts`.
- Add your professional photo if wanted.
- Review project descriptions and wording.
- Keep `public/resume.pdf` updated with the latest resume.
