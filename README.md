# Mirza Faiz — Portfolio

Personal developer portfolio built with Next.js 15, React 19 and Tailwind CSS 4.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Production build:

```bash
npm run build
npm start
```

## Edit your content

Almost everything lives in one file: `src/data/site.js`.

| What | Where in `site.js` |
| --- | --- |
| Name, email, GitHub, LinkedIn, live URL | `site` |
| Services accordion | `services` |
| Skills grid | `stack` (`shipped: true` adds the lime "Shipped" tag) |
| Projects | `projects` |
| Timeline | `journey` |
| Scrolling tech strip | `marquee` |

### Placeholders to replace

- `site.email` — set to mirxafaiz170@gmail.com
- `site.linkedin` — currently `https://www.linkedin.com/in/your-profile`
- `site.url` — set this to your real domain after deploying (used for SEO and the sitemap)
- `public/og.jpg` — social share image (1200×630)

### Add a new project

Add an object to the `projects` array. Featured projects (`featured: true`) get the large card with screenshot tabs; others appear as smaller cards below. Put screenshots in `public/projects/`.

```js
{
  slug: "my-app",
  featured: true,
  label: "Featured work",
  name: "MY APP",
  subtitle: "What it is",
  tagline: "One short line.",
  description: "Two or three sentences.",
  categories: ["Feature one", "Feature two"],
  highlights: ["Highlight one", "Highlight two"],
  stack: ["Next.js", "Supabase"],
  shots: [{ label: "Home", src: "/projects/my-app.webp", w: 1440, h: 900, alt: "Describe the screenshot" }],
  live: "https://...",
  source: "https://github.com/mirxafaiz/...",
}
```

Remove the `next` placeholder project once you have a second real one.

### Your photo

`public/images/portrait.webp` — a transparent-background cut-out, roughly 1000–1400 px tall, cropped from just above the head to the waist.

## Deploy

Push to GitHub, then import the repo on vercel.com. No environment variables are needed.

## Structure

```
src/
  app/          layout (SEO metadata), page, global styles, sitemap, robots, icon
  components/   one file per section (Hero, Intro, Process, Services, Stack, Work, Journey, Contact, Footer)
  data/site.js  all text content
public/
  images/       portrait
  projects/     project screenshots
```
