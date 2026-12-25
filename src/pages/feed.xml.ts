import rss from '@astrojs/rss';
import { getPosts, siteDescription, siteTitle } from '../posts';

export async function GET() {
  const posts = await getPosts();
  const site = import.meta.env.SITE;
  const lastBuildDate = posts[0] ? `<lastBuildDate>${posts[0].date.toUTCString()}</lastBuildDate>` : '';
  return rss({
    title: siteTitle,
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
