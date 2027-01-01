/* Where the words and pictures come from.
   1. content/content.json holds everything the site needs.
   2. Whatever Sanity has replaces it: projects, photos, the Studio page and the Commercial page.
   Set CONTENT=local to build without Sanity. */
import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import local from '../../content/content.json';

const config = { projectId: 'emw1jnbv', dataset: process.env.SANITY_DATASET || 'production', apiVersion: '2025-02-19', useCdn: true, perspective: 'published' };
const builder = createImageUrlBuilder(config);

const QUERY = `{
  "home": *[_id == "home"][0]{ "order": projects[]->slug.current, "featured": featured[]->slug.current },
  "projects": *[_type == "project" && defined(slug.current)]{ "slug": slug.current, title, place, subtitle, stats[]{label, value}, image, "video": video.asset->url, sections[]{layout, image, text} },
  "studio": *[_id == "studioPage"][0],
  "commercial": *[_id == "commercialPage"][0]
}`;

const WIDTHS = [480, 800, 1200, 1700, 2400];
const sentence = s => (s || '').trim().replace(/^\p{Ll}/u, c => c.toUpperCase());

/* a Sanity picture becomes { src, srcset, alt, ratio } */
export function picture(img) {
  if (!img?.asset?._ref) return null;
  const [, w, h] = img.asset._ref.match(/-(\d+)x(\d+)-/).map(Number), c = img.crop || {};
  const cw = w * (1 - (c.left || 0) - (c.right || 0)), ch = h * (1 - (c.top || 0) - (c.bottom || 0));
  const url = n => builder.image(img).width(n).auto('format').quality(80).fit('max').url();
  const sizes = WIDTHS.filter(n => n < cw).concat(Math.min(Math.round(cw), 2400)).filter((n, i, a) => a.indexOf(n) === i);
  return { src: url(Math.min(1200, Math.round(cw))), srcset: sizes.map(n => `${url(n)} ${n}w`).join(', '), alt: sentence(img.alt), ratio: +(cw / ch).toFixed(4) };
}
const paragraphs = t => (t || '').split(/\n\s*\n/).map(x => x.replace(/\s+/g, ' ').trim()).filter(Boolean);
const filled = o => Object.fromEntries(Object.entries(o || {}).filter(([k, v]) => k[0] !== '_' && v != null && v !== '' && !(Array.isArray(v) && !v.length)));

export function merge(data) {
  const found = Object.fromEntries(data.projects.map(p => [p.slug, p]));
  const projects = (data.home?.order || []).filter(s => found[s]).map(slug => {
    const p = found[slug];
    return {
      slug, title: p.title, place: p.place || '', subtitle: p.subtitle || '', stats: p.stats || [], image: picture(p.image), video: p.video || null,
      sections: (p.sections || []).map(s => ({ layout: s.layout || 'full', image: picture(s.image), text: paragraphs(s.text) })).filter(s => s.image)
    };
  }).filter(p => p.image);
  if (!projects.length) throw new Error('Sanity returned no projects');
  const page = (l, r) => { const s = filled(r); if (s.image) s.image = picture(s.image); return { ...l, ...s }; };
  return { projects, featured: data.home.featured || [], studio: page(local.studio, data.studio), commercial: page(local.commercial, data.commercial) };
}

async function load() {
  if (process.env.CONTENT === 'local') return local;
  if (process.env.CONTENT_FIXTURE) return merge(JSON.parse(await (await import('node:fs/promises')).readFile(process.env.CONTENT_FIXTURE, 'utf8')));
  /* if Sanity can't be reached this fails, and visitors keep seeing the page as it last was */
  return merge(await createClient(config).fetch(QUERY));
}
let kept, when = 0;
export const getContent = () => {
  if (!kept || Date.now() - when > 5000) { when = Date.now(); kept = load(); kept.catch(() => { kept = null; }); }
  return kept;
};
