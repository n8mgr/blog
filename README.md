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

## Deploy

CI deploys `master` to Cloudflare Workers and uploads a preview for each pull request from this repository at `pr-<number>-blog.<subdomain>.workers.dev`. It needs the `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_BLOG_API_TOKEN` repository secrets.
