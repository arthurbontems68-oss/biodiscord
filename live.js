// === Réglages ===
const INVITE = 'AVmxDw7qN6';      // code d'invitation Discord
const SALONS_DE_JEU = /./i;       // ex : /farm|partie/i pour ne compter que ces salons vocaux

(function () {
  if (!document.querySelector('[data-k]')) return;
  const put = (k, v) => document.querySelectorAll(`[data-k="${k}"]`).forEach(e => {
    if (e.textContent === String(v)) return;
    e.textContent = v; e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop'); });
  const get = async u => { const r = await fetch(u, { cache: 'no-store' }); if (!r.ok) throw new Error(r.status); return r.json(); };
  let guild;
  function rooms(list) {
    document.querySelectorAll('[data-k="rooms"]').forEach(box => {
      box.replaceChildren(...(list.length ? list : [[null]]).map(([nom, n]) => {
        const p = document.createElement('p'); p.className = 'room';
        p.textContent = nom ? `${nom} : ${n}` : 'Personne en vocal pour le moment. Lance la partie !'; return p; })); });
  }
  async function maj() {
    try {
      const inv = await get(`https://discord.com/api/v10/invites/${INVITE}?with_counts=true`);
      guild = inv.guild.id;
      put('online', inv.approximate_presence_count); put('total', inv.approximate_member_count);
    } catch (e) { put('online', '–'); put('total', '–'); }
    try {
      if (!guild) throw new Error('serveur inconnu');
      const w = await get(`https://discord.com/api/guilds/${guild}/widget.json`);
      const noms = new Map(w.channels.filter(c => SALONS_DE_JEU.test(c.name)).map(c => [c.id, c.name]));
      const compte = new Map();
      w.members.forEach(m => { if (noms.has(m.channel_id)) compte.set(m.channel_id, (compte.get(m.channel_id) || 0) + 1); });
      put('voice', [...compte.values()].reduce((a, b) => a + b, 0));
      rooms([...compte].map(([id, n]) => [noms.get(id), n]));
      put('status', 'Mis à jour à ' + new Date().toLocaleTimeString('fr-FR'));
    } catch (e) {
      put('voice', '–'); put('status', 'Le compteur vocal est indisponible pour le moment.');
      document.querySelectorAll('[data-k="rooms"]').forEach(b => b.textContent = 'Information indisponible.');
    }
  }
  maj(); setInterval(() => { if (!document.hidden) maj(); }, 60000);
})();
