/* All movement on the site: things appear as they are scrolled to, pictures drift, the header hides and returns,
   and one page turns into the next. Without this file every page still works as an ordinary page. */
const stage = document.getElementById('stage');
const still = matchMedia('(prefers-reduced-motion:reduce)');
const wait = ms => new Promise(r => setTimeout(r, ms));

/* ---------- things appear as they are scrolled to ---------- */
const seen = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  seen.unobserve(e.target);
  /* a picture waits until it has loaded, so it never unrolls empty */
  const pic = e.target.matches('.im') && e.target.querySelector('img'), start = () => e.target.classList.add('in');
  if (pic && !pic.complete) { pic.addEventListener('load', start, { once: true }); pic.addEventListener('error', start, { once: true }); } else start();
  if (e.target.matches('.im')) setTimeout(() => e.target.classList.add('done'), 2000);
}), { threshold: .08, rootMargin: '0px 0px -5% 0px' });
/* browsers count a picture that is still rolled up as off screen, so loading is started here, a screen ahead */
const soon = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { soon.unobserve(e.target); e.target.querySelector('img').loading = 'eager'; } }), { rootMargin: '900px 0px' });
const fetchPics = main => main.querySelectorAll('.im').forEach(e => e.querySelector('img[loading=lazy]') && soon.observe(e));
const watch = main => main.querySelectorAll('.im:not(.still),.see,.fade,.words').forEach(e => seen.observe(e));

/* ---------- pictures drift and grow with the scroll ---------- */
let movers = [], ticking = false;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
function gather(main) {
  movers = still.matches ? [] : [...main.querySelectorAll('[data-drift]')].map(el => ({ el, im: el.querySelector('.im'), k: +el.dataset.drift * (innerWidth > 760 ? 1 : .25), grow: 'grow' in el.dataset }));
  measure();
}
function measure() {
  movers.forEach(m => { let t = 0; for (let e = m.el; e && e !== document.body; e = e.offsetParent) t += e.offsetTop; m.top = t; m.h = m.el.offsetHeight; });
}
function place(y, ease) {
  const vh = innerHeight, half = innerWidth < 761 ? .4 : 1; let moving = false;
  movers.forEach(m => {
    const mid = clamp(m.top + m.h / 2 - y - vh / 2, -vh, vh), ty = mid * m.k * half;
    const p = m.grow ? clamp((vh - (m.top - y)) / (vh * .62), 0, 1) : 1, sc = .8 + .2 * (1 - (1 - p) ** 2);
    if (ease && m.y !== undefined) {
      m.y += (ty - m.y) * .13; m.s += (sc - m.s) * .13;
      if (Math.abs(ty - m.y) > .2 || Math.abs(sc - m.s) > .0008) moving = true; else { m.y = ty; m.s = sc; }
    } else { m.y = ty; m.s = sc; }
    m.el.style.transform = `translate3d(0,${m.y.toFixed(2)}px,0)`;
    if (m.grow) m.im.style.transform = m.s > .9995 ? '' : `scale(${m.s.toFixed(4)})`;
  });
  return moving;
}
const tick = () => { if (place(scrollY, true)) requestAnimationFrame(tick); else ticking = false; };
const kick = () => { if (!ticking && movers.length) { ticking = true; requestAnimationFrame(tick); } };

/* ---------- the header bar leaves on the way down and drops in on the way up ---------- */
const bar = document.querySelector('header'); let last = 0;
const showBar = on => bar.classList.toggle('away', !on);
addEventListener('scroll', () => {
  const y = Math.max(0, scrollY); kick();
  bar.classList.toggle('lift', y > 8);
  if (busy) { last = y; showBar(true); return; }
  if (y < 90) showBar(true); else if (y > last + 5) showBar(bar.contains(document.activeElement) && bar.querySelector(':focus-visible')); else if (y < last - 5) showBar(true); else return;
  last = y;
}, { passive: true });
bar.addEventListener('focusin', () => showBar(true));
addEventListener('resize', () => { measure(); kick(); });

/* ---------- moving between pages ---------- */
const slug = id => id && id.startsWith('project/') ? id.slice(8) : '';
const isList = id => id === 'home' || id === 'residential', kept = {}, HEAD = [['link[rel=canonical]', 'href'], ['meta[name=description]', 'content']];
var now = stage.querySelector('.page').dataset.page, busy = false;
history.scrollRestoration = 'manual';

/* each page is fetched once, a moment early if the pointer rests on its link */
const cache = new Map();
function load(path) {
  if (!cache.has(path)) cache.set(path, fetch(path).then(async r => {
    const d = new DOMParser().parseFromString(await r.text(), 'text/html'), page = d.querySelector('.page');
    if (!r.ok || !page) throw 0;
    return { page, id: page.dataset.page, title: d.title, head: Object.fromEntries(HEAD.map(([s, a]) => [s, d.querySelector(s)?.getAttribute(a)])) };
  }).catch(() => { cache.delete(path); return null; }));
  return cache.get(path);
}
const announce = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'vh' })); announce.setAttribute('aria-live', 'polite');

function wire(main) {
  main.querySelectorAll('.acc button').forEach(b => b.onclick = () => {
    b.setAttribute('aria-expanded', b.closest('.ai').classList.toggle('shown'));
  });
  /* project videos play only while on screen, and not at all for people who ask for less motion */
  if (!still.matches) {
    const eye = new IntersectionObserver(es => es.forEach(e => { const v = e.target.querySelector('.mv'); e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }), { threshold: 0 });
    main.querySelectorAll('.mv').forEach(v => { v.muted = true; eye.observe(v.closest('.im')); });
  }
  const film = main.querySelector('.film');
  if (film) {
    /* the still sits underneath, so there is always a picture; plays on screen only, a click pauses it */
    const v = film.querySelector('video'); let held = still.matches, near = false;
    v.muted = true;
    const run = () => { near && !held ? v.play().catch(() => {}) : v.pause(); film.setAttribute('aria-label', (held ? 'Play' : 'Pause') + ' video: downtown Toronto office towers at dusk'); };
    new IntersectionObserver(es => { near = es[es.length - 1].isIntersecting; run(); }, { threshold: .15 }).observe(film);
    film.onclick = () => { held = !held; run(); };
  }
  const v = main.querySelector('.name video');
  if (v) {
    /* plays only while on screen; a click pauses it; reduced motion rests on the opened name */
    const b = v.parentNode; let held = still.matches, near = false;
    v.muted = true;
    const run = () => { near && !held ? v.play().catch(() => {}) : v.pause(); b.setAttribute('aria-label', (held ? 'Play' : 'Pause') + ' animation: the COM_N logo opens to read Collab: McNeil + Nam'); };
    if (held && innerWidth > 760) v.preload = 'metadata';
    if (held) v.addEventListener('loadedmetadata', () => { v.currentTime = v.duration * .45; }, { once: true });
    const eye = new IntersectionObserver(es => { near = es[es.length - 1].isIntersecting; run(); }, { threshold: .2 });
    eye.observe(b);
    /* as tall as the paragraph's letters, and level with them at the top */
    const text = main.querySelector('.say .big'), pen = document.createElement('canvas').getContext('2d');
    const fit = () => {
      if (innerWidth < 761) { b.style.cssText = ''; return; }
      const cs = getComputedStyle(text), lh = parseFloat(cs.lineHeight); pen.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const m = pen.measureText('H'), base = (lh - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent;
      const top = base - m.actualBoundingBoxAscent, k = (text.offsetHeight - top - (lh - base)) / 498;
      b.style.cssText = `width:${754 * k}px;margin-top:${top - 7 * k}px;margin-right:${-5 * k}px`;
    };
    new ResizeObserver(fit).observe(text); document.fonts.ready.then(fit);
    b.onclick = () => { held = !held; run(); };
  }
  return main;
}
function mark(id) {
  document.querySelectorAll('nav a').forEach(a => { const on = a.pathname === '/' + id || (slug(id) && a.pathname === '/residential'); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
}
const inView = r => r.width && r.bottom > 0 && r.top < innerHeight;

async function go(path, from, push) {
  if (path === location.pathname && push) { scrollTo({ top: 0, behavior: still.matches ? 'auto' : 'smooth' }); return; }
  busy = true; const here = scrollY;
  const doc = await load(path);
  if (!doc) { location.href = path; return; }   /* anything unexpected: an ordinary page load */
  const old = stage.querySelector('.page'), prev = now, id = doc.id;
  kept[now] = here;
  if (push) history.pushState(null, '', path);
  const back = !push ? kept[id] || 0 : isList(id) && slug(prev) ? kept[id] || 0 : 0;   /* return to the same spot from a project */
  showBar(true);
  const next = wire(document.importNode(doc.page, true));
  now = id; mark(id); document.title = doc.title;
  for (const [sel, at] of HEAD) { const a = document.querySelector(sel), b = doc.head[sel]; if (a && b) a.setAttribute(at, b); }
  if (still.matches) {
    stage.replaceChildren(next); fetchPics(next); gather(next); place(back); scrollTo(0, back);
  } else {
    /* the picture that both pages share, if there is one on screen */
    let a = from && from.querySelector('.im');
    if (!a && slug(id)) a = [...old.querySelectorAll(`[data-p="${slug(id)}"] .im`)].find(e => inView(e.getBoundingClientRect()));
    if (!a && isList(id) && slug(prev)) a = old.querySelector('.ph .im');
    let r0 = a && a.getBoundingClientRect(); if (r0 && !inView(r0)) a = r0 = null;

    stage.classList.add('measuring'); stage.append(next); fetchPics(next); gather(next);
    let y = 0, b = null, r1 = null;
    if (a) b = slug(id) ? next.querySelector('.ph .im') : next.querySelector(`[data-p="${slug(prev)}"] .im`);
    const max = Math.max(0, next.scrollHeight - innerHeight);
    y = Math.min(back, max); place(y);
    if (b) {
      const at = () => { const r = b.getBoundingClientRect(); return { top: r.top + scrollY - y, left: r.left, width: r.width, height: r.height }; };
      r1 = at();
      if (isList(id) && (r1.top > innerHeight * .7 || r1.top + r1.height < innerHeight * .3)) {
        y = clamp(r1.top + y - (innerHeight - r1.height) / 2, 0, max); place(y); r1 = at();
      }
    }
    let fly, move;
    if (b) {
      fly = document.createElement('div'); fly.className = 'fly';
      fly.append(a.querySelector('img').cloneNode()); fly.firstChild.alt = '';
      const box = r => ({ top: r.top + 'px', left: r.left + 'px', width: r.width + 'px', height: r.height + 'px' });
      Object.assign(fly.style, box(r0)); document.body.append(fly);
      a.style.visibility = 'hidden'; b.style.visibility = 'hidden'; b.classList.add('still', 'in');
      move = fly.animate([box(r0), box(r1)], { duration: 1150, easing: 'cubic-bezier(.65,0,.12,1)', fill: 'forwards' });
    }
    old.classList.add('out');
    await wait(560);
    old.remove(); stage.classList.remove('measuring'); scrollTo(0, y); last = y; kick();
    if (move) {
      const land = async () => { await move.finished.catch(() => {}); b.style.visibility = ''; try { await b.querySelector('img').decode(); } catch (e) {} fly.remove(); setTimeout(() => { b.classList.remove('still'); b.classList.add('done'); }, 60); };
      land();
    }
  }
  watch(next);
  const h = next.querySelector('h1[tabindex]'); if (h && old) h.focus({ preventScroll: true });
  if (!still.matches && old) await wait(650);
  busy = false;
  announce.textContent = document.title;
  if (location.pathname !== path) go(location.pathname);
}
const internal = e => { const a = e.target.closest?.('a[href]'); return a && a.origin === location.origin && !a.target && !a.hasAttribute('download') && !/\.\w+$/.test(a.pathname) ? a : null; };
document.addEventListener('pointerover', e => { const a = internal(e); if (a && a.pathname !== location.pathname) load(a.pathname); });
document.addEventListener('click', e => {
  const a = internal(e);
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button || e.defaultPrevented) return;
  if (a.hash === '#content') { e.preventDefault(); const h = stage.querySelector('h1[tabindex]'); if (h) h.focus(); return; }
  if (a.hash) return;
  e.preventDefault();
  if (!busy) go(a.pathname, a.dataset.p ? a : null, true);
});
addEventListener('popstate', () => { if (!busy) go(location.pathname); });

/* the first page is already there */
const start = wire(stage.querySelector('.page')); fetchPics(start); gather(start); place(scrollY); watch(start);
