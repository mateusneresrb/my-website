# mateusneres.dev

> My personal website: who I am, what I work on, my projects and my resume, in English and Portuguese.

![The home page](docs/home.png)

This is a fork of [flext](https://github.com/FelixTellmann/flext) by [Felix Tellmann](https://github.com/FelixTellmann/). The original design and development are his, all rights reserved to him. With his permission, I adapted the website to my context.

## Pages

| Page   | English                                     | Portuguese                                      |
| ------ | ------------------------------------------- | ----------------------------------------------- |
| Home   | [mateusneres.dev](https://mateusneres.dev/) | [/pt](https://mateusneres.dev/pt)               |
| Resume | [/resume](https://mateusneres.dev/resume)   | [/pt/resume](https://mateusneres.dev/pt/resume) |

![The resume page](docs/resume.png)

## Run it

Needs Node.js 22 or newer.

```bash
npm install
npm run dev
```

| Command                | What it does                        |
| ---------------------- | ----------------------------------- |
| `npm run build`        | Builds the static pages             |
| `npm run typecheck`    | Checks the types                    |
| `npm run lint`         | Runs ESLint                         |
| `npm test`             | Runs the unit tests                 |
| `npm run format:check` | Checks the formatting with Prettier |

## Where things are

- `content/`: every text and list on the site. `en.ts` defines the shape, and `pt.ts` has to match it or the types fail.
- `components/`: one component per section, each with its CSS module.
- `app/`: routes, sitemap, robots and the 404 page. Each language has its own root layout, so `<html lang>` is right in the static HTML.
- `lib/seo.ts`: titles, canonical and language links, social cards and structured data.
- `content/site.ts`: links and `updatedAt`, the date search engines see. Change it when the content changes.
- `public/`: icons, social images and the PDF resumes.

## Decisions worth knowing

- **TypeScript 6, not 7.** `eslint-config-next` 16 depends on `typescript-eslint`, which supports TypeScript below 6.1.
- **GitHub contributions.** The number comes from GitHub's public contributions page, so no token is needed. The pages are rebuilt once a day. If GitHub fails during a build, `content/contributions.json` is used. If it fails later, the last good page stays online.
- **Theme.** A small script sets the theme before the first paint, so dark mode doesn't flash.
- **Browser translation is off.** The site has its own Portuguese version, and automatic translation can break React pages.
- **No phone number in the PDFs.** The files in `public/` are public copies of the resume, without the phone.

## Credits

Special thanks to [Felix Tellmann](https://github.com/FelixTellmann/) for allowing me to use this website to create my portfolio.
