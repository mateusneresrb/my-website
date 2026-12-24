# mateusneres.dev

> My personal website: who I am, what I work on, my projects and my resume, in English and Portuguese.

![The home page](docs/home.png)

This is a fork of [flext](https://github.com/FelixTellmann/flext) by [Felix Tellmann](https://github.com/FelixTellmann/). The original design and development are his, all rights reserved to him. With his permission, I adapted the website to my context.

## Pages

| Page   | English                                     | Portuguese                                      |
| ------ | ------------------------------------------- | ----------------------------------------------- |
| Home   | [mateusneres.dev](https://mateusneres.dev/) | [/pt](https://mateusneres.dev/pt)               |
| Resume | [/resume](https://mateusneres.dev/resume)   | [/pt/resume](https://mateusneres.dev/pt/resume) |

### Work

What I do at VDClip and PagBank, each with a small demo to try.

![VDClip and PagBank](docs/work.png)

### Cloud and AI

The six steps that turn a long video into a clip at VDClip, and the AWS services I work with.

![Cloud and AI](docs/cloud.png)

### About

My story since the first line of code in 2015, with GitHub contributions and a timeline.

![About me](docs/about.png)

### Portfolio

Projects by type, with links to the code when it is public.

![Portfolio](docs/portfolio.png)

### Resume

Experience, education, certifications and skills, with a PDF to download.

![Resume](docs/resume.png)

### Portuguese and dark theme

![The Portuguese home page in the dark theme](docs/home-pt-dark.png)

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

## Project structure

```text
app/
  (en)/              English layout, home and /resume
  (pt)/pt/           Portuguese layout, home and /pt/resume
  global-not-found   The 404 page, in both languages
  sitemap, robots, manifest
assets/images/       Photos and project images, optimized at build time
components/          One component per section, with its CSS module
content/
  en.ts, pt.ts       Every text. pt.ts has to match the shape of en.ts
  site.ts            Links, name and updatedAt
  projects.ts        Portfolio projects
  tools.ts           Skills and where I used them
  cloud.ts           AWS services and pipeline steps
  timeline.ts        Years in the timeline
  contributions.json Saved GitHub contributions, used if GitHub fails
lib/
  seo.ts             Titles, canonical and language links, structured data
  i18n.ts            Languages and their addresses
  github.ts          Daily GitHub contributions
public/              Icons, logos, social images and the PDF resumes
docs/                The screenshots in this README
```

When the content changes, update `updatedAt` in `content/site.ts`. Search engines read that date.

## Decisions worth knowing

- **TypeScript 6, not 7.** `eslint-config-next` 16 depends on `typescript-eslint`, which supports TypeScript below 6.1.
- **GitHub contributions.** The number comes from GitHub's public contributions page, so no token is needed. The pages are rebuilt once a day. If GitHub fails during a build, `content/contributions.json` is used. If it fails later, the last good page stays online.
- **Theme.** A small script sets the theme before the first paint, so dark mode doesn't flash.
- **Browser translation is off.** The site has its own Portuguese version, and automatic translation can break React pages.
- **No phone number in the PDFs.** The files in `public/` are public copies of the resume, without the phone.

## Credits

Special thanks to [Felix Tellmann](https://github.com/FelixTellmann/) for allowing me to use this website to create my portfolio.
