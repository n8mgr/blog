import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, siteDescription } from '../posts';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  const site = context.site!;
  const lastBuildDate = posts[0] ? `<lastBuildDate>${posts[0].date.toUTCString()}</lastBuildDate>` : '';
  return rss({
    title: '~/n8m.us',
    description: siteDescription,
    site,
    trailingSlash: false,
    xmlns: { atom: 'http://www.w3.org/2005/Atom' },
    customData: `<language>en-us</language><atom:link href="${new URL('feed.xml', site)}" rel="self" type="application/rss+xml"/>${lastBuildDate}`,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      categories: post.data.tags,
      pubDate: post.date,
      link: `/posts/${post.id}`,
    })),
  });
}
