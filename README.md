# Chikondi Chambamba portfolio

React, TypeScript, Vite, Tailwind CSS and Framer Motion.

```
npm install
npm run dev      # local development
npm run build    # type-check and build to dist/
npm run preview  # view the build
```

## Updating content

| What | Where |
| --- | --- |
| Name, intro, About, email, LinkedIn, GitHub, CV | `src/data/site.ts` |
| Experience and education | `src/data/experience.ts` |
| Services | `src/data/services.ts` |
| Skills | `src/data/skills.ts` |
| Projects and case studies | `src/data/projects.ts` |
| Portraits | `src/assets/images/` |
| Page title, description, structured data | `index.html` |

**CV:** put the PDF in `public/` and set `cvFile` in `src/data/site.ts`. The button becomes
"Download CV". Remove the referees page first, because anyone can open the file.

**Projects:** the first entry is featured and the rest form a grid. Each gets its own page at
`/projects/<slug>`. Set `image` to replace the system diagram on the card with a screenshot.

## Settings

Copy `.env.example` to `.env.local`. It covers phone visibility, the contact form service and the
site address. Set the same names on your host, then rebuild.

The contact form opens the visitor's email app until `VITE_CONTACT_ENDPOINT` is set. The sending
code is in `src/lib/contact.ts`.

## Deploying

Every push to `main` builds the site and publishes it to GitHub Pages
(`.github/workflows/deploy.yml`):
https://chikondichambamba.github.io/chikondi-chambamba-portfolio/

For another host, run `npm run build` and upload `dist/`. Set `BASE_PATH` if the site is not
at the root of its domain, e.g. `BASE_PATH=/my-folder/`. Direct links to case studies work
without redirect rules.
