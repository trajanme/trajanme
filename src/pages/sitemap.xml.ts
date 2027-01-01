import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// Static pages are discovered from src/pages so that new ones are listed automatically.
// The 404 page, dynamic routes and the share-link viewer are not meant to be indexed.
const pages = Object.keys(import.meta.glob('./**/*.astro'))
  .filter(file => !file.includes('[') && file !== './404.astro' && !file.startsWith('./picolle/view/'))
  .map(file => file.slice(1).replace(/\.astro$/, '').replace(/\/index$/, '') + '/');

export const GET: APIRoute = async ({ site }) => {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const paths = [...pages, ...posts.map(post => `/blog/${post.id}/`)].sort();
  const urls = paths.map(path => `  <url><loc>${new URL(path, site).href}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
