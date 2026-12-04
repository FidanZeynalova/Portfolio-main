const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const load = (k, d) => { try { return localStorage.getItem(k) || d } catch (e) { return d } };
const save = (k, v) => { try { localStorage.setItem(k, v) } catch (e) { } };
const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
let lang = load('fz_lang', 'az'), theme = load('fz_theme', matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light'), io, tt;
const t = o => o[lang] ?? o.az;

function render() {
  const u = UI[lang], D = DATA, h = D.hero[lang]; let wi = 0;
  document.documentElement.lang = lang;
  $('#nav').innerHTML = Object.entries(u.nav).map(([k, v]) => `<a href="#${k}">${v}</a>`).join('');
  $('#cv').textContent = u.cv; $('#cv').href = SITE.cv; $('#m-v').textContent = u.verify;
  $$('[data-l]').forEach(b => b.classList.toggle('on', b.dataset.l === lang));
  const head = k => `<div class="head rv"><small>${u.sec[k][0]}</small><h2>${u.sec[k][1]}</h2></div>`;
  const words = (s, c = '') => s.trim().split(' ').filter(Boolean).map(w => `<span class="w ${c}" style="--i:${wi++}">${w}</span>`).join(' ');
  const frame = `<div class="frame" data-i="${SITE.initials}"><img src="${SITE.photo}" alt="" onerror="this.remove()"></div>`;
  const chips = a => a.map((x, j) => `<span style="--j:${j}">${x}</span>`).join('');
  $('#app').innerHTML = `
  <section id="hero" class="wrap hero">
    <div class="blob b1"></div><div class="blob b2"></div>
    <div>
      <span class="badge rv">👋 ${u.hello} ${SITE.name}</span>
      <h1>${words(h.a)} ${words(h.b, 'acc')} ${words(h.c)}</h1>
      <p class="typed rv" style="--d:.5s">${u.iam} <b id="typed"></b><i class="caret"></i></p>
      <p class="sub rv" style="--d:.6s">${h.sub}</p>
      <div class="btns rv" style="--d:.7s"><a class="btn mag" href="#contact">${u.cta} →</a><a class="btn ghost mag" href="${SITE.cv}" download>${u.cv}</a></div>
    </div>
    <div class="photo rv" style="--d:.3s"><div class="ring"></div>${frame}
      <span class="pill p1">${SITE.roles[lang][0]}</span><span class="pill p2">${SITE.roles[lang][2]}</span></div>
  </section>
  <div class="mq"><div>${[...D.strip, ...D.strip, ...D.strip, ...D.strip].map(x => `<span>✦ ${x}</span>`).join('')}</div></div>
  <section id="about" class="wrap"><div class="about rv"><div class="av">${frame}</div><div>
    <small>${u.sec.about[0]}</small><h2>${u.sec.about[1]}</h2><p>${t(D.about)}</p>
    <div class="stats">${SITE.stats.map(s => `<div><b class="cnt" data-n="${s.n}" data-s="${s.s}">0</b><span>${t(s)}</span></div>`).join('')}</div></div></div></section>
  <section id="skills" class="wrap">${head('skills')}
    <div class="grid g3">${D.skills.map((c, i) => `<article class="card rv" style="--d:${i * .08}s"><h3><span class="ic">${c.i}</span>${t(c)}</h3><div class="chips">${chips(c.items)}</div></article>`).join('')}
    <article class="card rv"><h3>${u.soft}</h3><div class="chips">${chips(D.soft.map(s => s.i + ' ' + t(s)))}</div></article></div></section>
  <section id="education" class="wrap">${head('education')}<div class="grid g2">${D.edu.map((e, i) => `
    <article class="card rv" style="--d:${i * .08}s"><div class="row"><div><h3>${t(e)}</h3><em>${e.org}</em></div><small>${e.per}</small></div></article>`).join('')}</div></section>
  <section id="certs" class="wrap">${head('certs')}<div class="grid g3">${D.certs.map((c, i) => `
    <article class="card rv" role="button" tabindex="0" data-cert="${i}" style="--d:${i * .1}s"><div class="thumb">${c.i}${c.img ? `<img src="${c.img}" alt="" onerror="this.remove()">` : ''}</div><h3>${c.title}</h3><em>${c.issuer} • ${c.date}</em></article>`).join('')}</div></section>
  <section id="projects" class="wrap">${head('projects')}<div class="grid g2">${D.projects.map((p, i) => `
    <article class="card rv" style="--d:${i * .1}s"><div class="thumb">${p.i}</div><h3>${t(p)}</h3><p>${t(p.d)}</p>
    <div class="chips">${chips(p.tech)}</div><div class="links"><a href="${p.gh}" target="_blank" rel="noopener">GitHub ↗</a><a href="${p.demo}" target="_blank" rel="noopener">Demo ↗</a></div></article>`).join('')}</div></section>
  <section id="vol" class="wrap">${head('vol')}<div class="grid g2">${D.vol.map((v, i) => `
    <article class="card rv" style="--d:${i * .1}s">
      <div class="thumb tall">${v.i}${v.img ? `<img src="${v.img}" alt="" onerror="this.remove()">` : ''}</div>
      <div class="row"><div><h3>${t(v)}</h3><em>${v.org}</em></div><small>${v.date}</small></div>
      <p>${t(v.d)}</p>
      ${v.link ? `<div class="links"><a href="${v.link}" target="_blank" rel="noopener">LinkedIn ↗</a></div>` : ''}
    </article>`).join('')}</div></section>
  <section id="contact" class="wrap"><div class="about contact rv"><div>
    <small>${u.sec.contact[0]}</small><h2>${u.sec.contact[1]}</h2>
    <a class="cl" href="mailto:${SITE.email}">✉️ ${SITE.email}</a><a class="cl" href="${SITE.linkedin}" target="_blank" rel="noopener">💼 LinkedIn</a><a class="cl" href="${SITE.github}" target="_blank" rel="noopener">💻 GitHub</a></div>
    <form><input name="n" required placeholder="${u.f.n}"><input name="e" type="email" required placeholder="${u.f.e}"><textarea name="m" rows="4" required placeholder="${u.f.m}"></textarea>
    <button class="btn mag">${u.f.s} →</button></form></div></section>
  <footer class="wrap">© 2026 ${SITE.name}. ${u.rights} <a href="#hero">${u.top} ↑</a></footer>`;
  fx();
}

function count(el) {
  const n = +el.dataset.n, d = (String(n).split('.')[1] || '').length, s = el.dataset.s || '';
  if (reduce) { el.textContent = n.toFixed(d) + s; return }
  const t0 = performance.now();
  (function f(now) { const p = Math.min((now - t0) / 1600, 1); el.textContent = (n * (1 - Math.pow(1 - p, 3))).toFixed(d) + s; if (p < 1) requestAnimationFrame(f) })(t0);
}

function typer() {
  clearTimeout(tt); const el = $('#typed'); if (!el) return;
  const rs = SITE.roles[lang]; let i = 0, j = 0, del = false;
  (function s() {
    const w = rs[i]; el.textContent = w.slice(0, j);
    if (!del && j === w.length) { del = true; tt = setTimeout(s, 1400); return }
    if (del && j === 0) { del = false; i = (i + 1) % rs.length }
    j += del ? -1 : 1; tt = setTimeout(s, del ? 40 : 80);
  })();
}

function fx() {
  if (io) io.disconnect();
  io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); if (e.target.classList.contains('cnt')) count(e.target); io.unobserve(e.target);
  }), { threshold: .15 });
  $$('.rv,.cnt,.tl').forEach(el => io.observe(el));
  $$('.card').forEach(c => {
    c.onmousemove = e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
      if (!reduce) { c.style.setProperty('--rx', (.5 - y) * 8 + 'deg'); c.style.setProperty('--ry', (x - .5) * 8 + 'deg') }
    };
    c.onmouseleave = () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg') };
  });
  $$('.mag').forEach(b => {
    b.onmousemove = e => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .25}px ${(e.clientY - r.top - r.height / 2) * .35}px` };
    b.onmouseleave = () => b.style.translate = '';
  });
  typer();
}

function setTheme(v) { theme = v; document.documentElement.dataset.theme = v; $('#theme').textContent = v === 'dark' ? '☀️' : '🌙'; save('fz_theme', v) }
$('#theme').onclick = () => setTheme(theme === 'dark' ? 'light' : 'dark');
$$('[data-l]').forEach(b => b.onclick = () => { lang = b.dataset.l; save('fz_lang', lang); render() });

const openCert = i => {
  const c = DATA.certs[i]; $('#m-t').textContent = c.title; $('#m-d').textContent = `${c.issuer} • ${c.date}`;
  $('#m-id').textContent = c.id;
  $('.big').innerHTML = c.i + (c.img ? `<img src="${c.img}" alt="">` : '');
  $('#m-v').href = c.url || '#'; $('#m-v').style.display = c.url ? '' : 'none';
  $('#modal').showModal();
};
document.addEventListener('click', e => { const c = e.target.closest('[data-cert]'); if (c) openCert(+c.dataset.cert) });
document.addEventListener('keydown', e => { const c = e.target.closest && e.target.closest('[data-cert]'); if (c && e.key === 'Enter') openCert(+c.dataset.cert) });
$('#modal').onclick = e => { if (e.target.id === 'modal') e.target.close() };
document.addEventListener('submit', e => {
  e.preventDefault(); const d = new FormData(e.target);
  location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(d.get('n'))}&body=${encodeURIComponent(d.get('m') + '\n\n' + d.get('e'))}`;
});

addEventListener('scroll', () => {
  const h = document.documentElement;
  $('#progress').style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight || 1)})`;
  $('header').classList.toggle('sc', h.scrollTop > 10);
}, { passive: true });

/* ---- Xüsusi kursor: nöqtə + gecikməli halqa + işıltı izi ---- */
if (matchMedia('(hover:hover) and (pointer:fine)').matches && !reduce) {
  document.body.classList.add('has-cursor');
  const dot = $('.cur-dot'), ring = $('.cur-ring'); let x = 0, y = 0, rx = 0, ry = 0, last = 0;
  addEventListener('mousemove', e => {
    x = e.clientX; y = e.clientY;
    dot.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
    document.documentElement.style.setProperty('--px', x / innerWidth - .5);
    document.documentElement.style.setProperty('--py', y / innerHeight - .5);
    const n = performance.now();
    if (n - last > 45) { // izin sıxlığı: 45 ms-i dəyişin
      last = n; const s = document.createElement('i'); s.className = 'spark';
      s.style.cssText = `left:${x}px;top:${y}px;--dx:${Math.random() * 40 - 20}px;--dy:${Math.random() * 40 - 20}px`;
      document.body.appendChild(s); setTimeout(() => s.remove(), 700);
    }
  });
  (function loop() { rx += (x - rx) * .15; ry += (y - ry) * .15; ring.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%)`; requestAnimationFrame(loop) })();
  document.addEventListener('mouseover', e => ring.classList.toggle('hov', !!e.target.closest('a,button,.card,input,textarea')));
  addEventListener('mousedown', () => ring.classList.add('down'));
  addEventListener('mouseup', () => ring.classList.remove('down'));
}

setTheme(theme); render();
