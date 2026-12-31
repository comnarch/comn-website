/* Where the words and pictures come from.
   1. content/content.json holds everything the site needs.
   2. Sanity, when it answers, replaces whatever it has: projects, photos, and later the other pages.
   Set CONTENT=local to build without Sanity. */
import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import local from '../../content/content.json';

const config = { projectId: '6uk46kal', dataset: process.env.SANITY_DATASET || 'production', apiVersion: '2025-02-19', useCdn: false, perspective: 'published' };
const builder = createImageUrlBuilder(config);

const QUERY = `{
  "home": *[_type == "home"] | order(_updatedAt desc)[0]{ "order": projects[]->slug.current, "featured": featured[]->slug.current },
  "projects": *[_type == "project" && defined(slug.current)]{ "slug": slug.current, title, "place": subtitle, line, stats[]{label, value}, mainImage, "video": mainVideo.asset->url, sections[]{layout, image, text} },
  "about": *[_type == "info" && slug.current == "about"] | order(_updatedAt desc)[0]{
    "press": sections[_type == "publications"][0].items[]{ "source": title, "title": subtitle, "url": href },
    "team": sections[_type == "studio"][0].items[]{ name, role }
  },
  "studio": *[_type == "studioPage"][0],
  "commercial": *[_type == "commercialPage"][0]
}`;

const WIDTHS = [480, 800, 1200, 1700, 2400];
const caps = s => s.trim().replace(/(^|\s)\p{Ll}/gu, c => c.toUpperCase());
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
const paragraphs = blocks => (blocks || []).map(b => (b.children || []).map(s => s.text).join('').trim()).filter(Boolean);
const filled = o => Object.fromEntries(Object.entries(o || {}).filter(([k, v]) => k[0] !== '_' && v != null && v !== '' && !(Array.isArray(v) && !v.length)));

/* The team, awards and publications are kept on the Info Page "about" in Sanity. Quotation marks and brackets
   typed there for the previous site are left out here. */
const press = items => (items || []).filter(i => i.source).map(i => ({ ...i, title: (i.title || '').trim().replace(/^["“](.*)["”]$/, '$1').replace(/(\w)'(\w)/g, '$1’$2') }));
const team = items => (items || []).filter(t => t.name).map(t => ({ name: t.name, role: sentence((t.role || '').replace(/^\((.*)\)$/, '$1').replace(/ \((.*)\)$/, ', $1')) }));

export function merge(data) {
  const words = Object.fromEntries(local.projects.map(p => [p.slug, p]));
  const found = Object.fromEntries(data.projects.map(p => [p.slug, p]));
  const order = data.home?.order || local.projects.map(p => p.slug);
  const projects = order.filter(s => found[s]).map(slug => {
    const p = found[slug], l = words[slug] || {};
    return {
      slug, title: p.title, place: l.place || caps((p.place || '').split('\n')[0]),
      subtitle: p.line || l.subtitle || '', stats: p.stats?.length ? p.stats : l.stats || [],
      image: picture(p.mainImage) || l.image, video: p.video || null,
      sections: (p.sections || []).map(s => ({ layout: s.layout === 'top-wide' || !s.layout ? 'full' : s.layout, image: picture(s.image), text: paragraphs(s.text) })).filter(s => s.image)
    };
  }).filter(p => p.image);
  const page = (l, r) => { const s = filled(r); if (s.image) s.image = picture(s.image); return { ...l, ...s }; };
  return { ...local, projects, featured: data.home?.featured?.length ? data.home.featured : local.featured, studio: page(page(local.studio, { press: press(data.about?.press), team: team(data.about?.team) }), data.studio), commercial: page(local.commercial, data.commercial) };
}

let once;
export const getContent = () => once ??= (async () => {
  if (process.env.CONTENT === 'local') return local;
  if (process.env.CONTENT_FIXTURE) return merge(JSON.parse(await (await import('node:fs/promises')).readFile(process.env.CONTENT_FIXTURE, 'utf8')));
  /* if Sanity can't be reached the build stops, and the site already online stays as it is */
  return merge(await createClient(config).fetch(QUERY));
})();
