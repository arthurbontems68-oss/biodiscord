// compteurs
const seen = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; seen.unobserve(e.target);
  const end = +e.target.dataset.count, t0 = performance.now();
  (function step(t) { const p = Math.min(Math.max((t - t0) / 1800, 0), 1);
    e.target.textContent = Math.round(end * (1 - (1 - p) ** 3)).toLocaleString('fr-FR') + '+';
    if (p < 1) requestAnimationFrame(step); })(t0);
}));
document.querySelectorAll('[data-count]').forEach(el => seen.observe(el));
// particules reliées + parallaxe
const cv = document.getElementById('dust'), cx = cv.getContext('2d');
const size = () => { cv.width = cv.clientWidth; cv.height = cv.clientHeight; };
size(); addEventListener('resize', size);
const pts = Array.from({ length: 60 }, () => ({ x: Math.random(), y: Math.random(), v: Math.random() * .0006 + .0002 }));
if (!calm) (function draw() { cx.clearRect(0, 0, cv.width, cv.height);
  pts.forEach((p, i) => { p.y = (p.y - p.v + 1) % 1; const x = p.x * cv.width, y = p.y * cv.height;
    cx.fillStyle = '#f0b83899'; cx.beginPath(); cx.arc(x, y, 1.4, 0, 7); cx.fill();
    pts.slice(i + 1).forEach(o => { const d = Math.hypot(x - o.x * cv.width, y - o.y * cv.height);
      if (d < 110) { cx.strokeStyle = `rgba(240,184,56,${.18 * (1 - d / 110)})`; cx.beginPath(); cx.moveTo(x, y); cx.lineTo(o.x * cv.width, o.y * cv.height); cx.stroke(); } }); });
  requestAnimationFrame(draw); })();
if (!calm) addEventListener('scroll', () => document.querySelector('.inner').style.translate = `0 ${scrollY * .15}px`, { passive: true });

const steps = document.querySelector('.steps');
function avance() { const r = steps.getBoundingClientRect();
  steps.querySelector('.fill').style.transform = `scaleY(${Math.min(Math.max((innerHeight * .75 - r.top) / r.height, 0), 1)})`; }
addEventListener('scroll', avance, { passive: true }); avance();
