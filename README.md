# Rahul's portfolio

Built with Next.js, hosted on Vercel. Every change pushed to GitHub goes live automatically.

## Add a new project (case study / PRD)

1. Copy `content/_template.md` into `content/projects/`.
2. Rename it, e.g. `content/projects/my-new-project.md`. The name becomes the page address: `/work/my-new-project`.
3. Fill in the top section (title, metrics, at-a-glance) and write the story below it.
4. Change `draft: true` to `draft: false` when it's ready.
5. Commit. Vercel publishes it in about a minute.

## Edit your details

Everything on the home page (headline, highlights, approach, certifications, LinkedIn) is in `content/site.json`.

- **Photo:** put the image in `public/images/` and set `"photo": "/images/your-photo.jpg"`.
- **Project screenshot:** put it in `public/images/` and set `image: /images/name.png` in the project file.
- **Contact form:** create a free form at formspree.io and paste its URL into `"contactFormEndpoint"`. Until then, the button sends people to LinkedIn.
- **Certificate links:** add each link to `"url"`.

## Hide a project

Set `draft: true` in its file.
