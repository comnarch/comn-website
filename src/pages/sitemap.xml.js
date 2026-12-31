import { getContent } from '../lib/content.js';
export async function GET({ site }) {
  const { projects } = await getContent();
  const urls = ['/', '/residential', '/commercial', '/studio', ...projects.map(p => `/project/${p.slug}`)];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u => `<url><loc>${new URL(u, site).href}</loc></url>`).join('')}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
}
