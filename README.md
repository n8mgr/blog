# ~/n8m.us

## Run

```sh
npm install
npm run dev
```

Open <http://localhost:4321>.

## Add a post

Create `src/content/posts/YYYY-MM-DD-slug.md`:

```markdown
---
{
  "title": "Post title",
  "description": "A short summary",
  "tags": ["rust", "web"]
}
---

Write Markdown here.
```

The filename date is used as the publication date at midnight UTC.

## Test

```sh
npx playwright install chromium
npm run lint
npm run check
npm test
```

`npm test` builds the site, serves it with `wrangler dev`, and runs the browser and accessibility tests in `tests/`.

## Deploy

Cloudflare's GitHub integration builds and deploys `master`, and comments a preview link on each pull request.
