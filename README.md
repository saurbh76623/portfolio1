# Saurabh Gupta — portfolio

A responsive React portfolio for AI/ML, data science, and software projects, with education, experience, skills, and contact pages.

## Develop

Use Node.js 20 or newer with npm.

```sh
npm ci
npm start
```

## Verify and build

```sh
CI=true npm test -- --watchAll=false --runInBand
npm run build
```

Vercel builds the application with `npm run build` and serves `build/`. `vercel.json` sends application routes to `index.html` so links such as `/education` work when opened directly.

## Update the content

- `src/config/portfolio.js`: name, summary, education, experience, project URLs, and skills.
- `public/portrait.png`: the supplied portrait, displayed using a responsive CSS crop.
- `src/App.js`: page layout, navigation, social links, and email-draft contact form.
- `src/App.css`: layout, type, colours, and responsive styles.
- `public/index.html`: metadata and social sharing preview.

Education and experience are carried forward from the repository's existing portfolio configuration. Update the dates, CGPA, and role status here when they change. Coursework is listed as coursework rather than certification.

The contact form opens the visitor's email application with a populated draft. The visitor must send that draft. No backend mail service is configured.

Google Fonts supplies DM Sans and Manrope; local sans-serif fallbacks remain available when that service is unavailable. The decorative project illustrations are conceptual visuals, not dashboard screenshots.
