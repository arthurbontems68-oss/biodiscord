let filtre = 'all';
const q = document.getElementById('q');
function trier() { let n = 0;
  $$('.mod').forEach(m => { const ok = (filtre === 'all' || m.dataset.type === filtre) && m.dataset.name.includes(q.value.toLowerCase().trim()); m.hidden = !ok; n += ok; });
  document.getElementById('none').hidden = n > 0; }
q.oninput = trier;
$$('.chip').forEach(c => c.onclick = () => { $$('.chip').forEach(x => x.classList.toggle('on', x === c)); filtre = c.dataset.f; trier(); });
$$('.copylink').forEach(b => b.onclick = () => {
  const url = location.href.split('#')[0] + '#' + b.dataset.id;
  navigator.clipboard.writeText(url).then(() => b.textContent = 'Copié ✔').catch(() => prompt('Copie ce lien :', url));
  setTimeout(() => b.textContent = 'Copier le lien', 2000); });
