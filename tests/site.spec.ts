import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';

async function expectAccessible(page: Page) {
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations).toEqual([]);
}

async function postPaths(page: Page) {
  await page.goto('/');
  const links = page.getByRole('article').getByRole('link');
  await expect(links).not.toHaveCount(0);
  return links.evaluateAll((all) => all.map((link) => link.getAttribute('href') ?? ''));
}

test('home page lists posts and is accessible', async ({ page }) => {
  await postPaths(page);
  await expectAccessible(page);
});

test('post pages are accessible', async ({ page }) => {
  for (const path of await postPaths(page)) {
    await page.goto(path);
    await expect(page.getByRole('article').getByRole('heading', { level: 1 })).toBeVisible();
    await expectAccessible(page);
  }
});

test('unknown paths serve the not found page', async ({ page }) => {
  const response = await page.goto('/does-not-exist');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Not found' })).toBeVisible();
  await expectAccessible(page);
});

test('search filters posts and announces the count', async ({ page }) => {
  await page.goto('/');
  const rows = page.getByRole('article');
  const search = page.getByRole('searchbox', { name: 'Search posts' });
  const status = page.locator('#search-status');
  const total = await rows.count();
  const title = await rows.first().getByRole('heading').innerText();

  await expect(status).toHaveAttribute('aria-live', 'polite');

  await search.fill('no post matches this');
  await expect(rows).toHaveCount(0);
  await expect(status).toHaveText('0 posts found');

  await search.fill(title.toUpperCase());
  await expect(rows).toHaveCount(1);
  await expect(rows.getByRole('heading', { name: title, exact: true })).toBeVisible();
  await expect(status).toHaveText('1 post found');

  await search.fill('');
  await expect(rows).toHaveCount(total);
  await expect(status).toBeEmpty();
});

test('feed has an item for every post', async ({ page, request }) => {
  const paths = await postPaths(page);
  const feed = await (await request.get('/feed.xml')).text();

  expect(feed.match(/<item>/g)).toHaveLength(paths.length);
  for (const path of paths) {
    expect(feed).toContain(`${path}</link>`);
  }
});

test('old sitemap URL redirects to the sitemap index', async ({ request }) => {
  const redirect = await request.get('/sitemap.xml', { maxRedirects: 0 });
  expect(redirect.status()).toBe(301);
  expect(redirect.headers().location).toMatch(/\/sitemap-index\.xml$/);
  await expect(await request.get('/sitemap.xml')).toBeOK();
});
