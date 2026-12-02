const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $$ = s => [...document.querySelectorAll(s)];

// anciens liens du type /#mods ou /#pack-1
if (/(\/|index\.html)$/.test(location.pathname) && location.hash) {
  const h = location.hash.slice(1);
  if (['mods','communaute','recrutement'].includes(h)) location.replace(h + '.html');
  else if (/^(mod|pack)-\d+$/.test(h)) location.replace('mods.html#' + h);
}

// titres lettre par lettre
$$('.split').forEach(t => {
  const text = t.textContent; let i = 0;
  t.setAttribute('aria-label', text);
  t.innerHTML = text.split(' ').map(w => '<span class="word" aria-hidden="true">' +
    [...w].map(c => `<span class="ch" style="animation-delay:${i++ * 35}ms">${c}</span>`).join('') + '</span>').join(' ');
});

const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); }
}), { threshold: .08 });
$$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 90 + 'ms'; io.observe(el);
  el.addEventListener('transitionend', () => el.style.transitionDelay = '0ms', { once: true }); });

if (!calm) {
  $$('.tilt').forEach(c => {
    c.addEventListener('mousemove', e => { const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-6px)`; });
    c.addEventListener('mouseleave', () => c.style.transform = '');
  });
  // halo qui suit la souris
  $$('.frame').forEach(c => c.addEventListener('mousemove', e => { const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); }));
  // transition entre les pages
  $$('a[href$=".html"]').forEach(a => a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); document.body.classList.add('leaving'); setTimeout(() => location.href = a.href, 250); }));
}
addEventListener('pageshow', () => document.body.classList.remove('leaving'));

const bar = document.querySelector('.progress'), up = document.querySelector('.top');
addEventListener('scroll', () => { const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.width = (max ? scrollY / max * 100 : 0) + '%'; up.classList.toggle('show', scrollY > 500); }, { passive: true });
up.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
const burger = document.querySelector('.burger');
burger.onclick = () => burger.setAttribute('aria-expanded', document.querySelector('nav').classList.toggle('open'));

if (!calm && matchMedia('(pointer:fine)').matches) {
  const g = document.createElement('div'); g.className = 'glow'; document.body.append(g);
  addEventListener('mousemove', e => g.style.transform = `translate(${e.clientX}px,${e.clientY}px)`);
  $$('.btn').forEach(b => { b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect();
    b.style.translate = `${(e.clientX - r.left - r.width / 2) * .2}px ${(e.clientY - r.top - r.height / 2) * .3}px`; });
    b.addEventListener('mouseleave', () => b.style.translate = ''); });
}
