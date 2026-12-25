# dev-ahmed.com

The website of Ahmed Khaled: profile, services, projects, reviews and booking.
Built with Next.js (App Router), TypeScript, Tailwind CSS and Motion. There is no
database: all content is in files and every page is generated at build time.

## Run it

```bash
npm install
npm run dev      # development, http://localhost:3000
npm run lint     # code checks
npm run build    # production build, also validates all project files
npm run start    # serve the production build
```

## Change the content

| What | Where |
| --- | --- |
| Name, contact details, social links, booking link, search description | `content/site.ts` |
| About text, numbers, career, workflow, badges | `content/profile.ts` |
| Services and their pages | `content/services.ts` |
| CV | replace the PDF in `public/`, same file name |
| Reviews | `content/reviews.json` |
| Projects | `content/projects/<slug>.json` |
| Colors, light and dark | top of `app/globals.css` |
| Link preview image | `public/og.png` |

## Add a project

1. Copy `content/project-template.json` to `content/projects/<slug>.json`. The file
   name becomes the address: `smart-lamp.json` is served at `/projects/smart-lamp`.
2. Put its images in `public/projects/<slug>/` and write only their file names.
3. Run `npm run build`. Mistakes are reported with the file and the field.

`order` sets the position. The home page shows the first four projects with
`"featured": true`. Optional fields can be left empty, and their section is hidden.
All fields and allowed values are in `lib/project-schema.ts` and `lib/project-labels.ts`.

## Search engines

Titles, descriptions, canonical addresses, the sitemap and schema.org data are built
from the content files. Redirects from the old WordPress site and from
`portfolio.dev-ahmed.com` are in `next.config.ts`.
