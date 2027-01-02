// Liaison en direct entre l'écran et les téléphones. Rien n'est enregistré : les messages passent puis disparaissent.
const Net = (() => {
  const HOST = 'rscyrnckhxuisvasnzwy.supabase.co', KEY = 'sb_publishable_fcL1QBqT1_2yintE7i3gPQ_DOcRIWc_';
  // Envoie un message, avec deux nouvelles tentatives si le réseau hésite.
  async function send(topic, payload, tries = 3) {
    for (let k = 0; k < tries; k++) {
      try {
        const r = await fetch(`https://${HOST}/realtime/v1/api/broadcast`, { method: 'POST',
          headers: { apikey: KEY, 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: [{ topic, event: 'm', payload, private: false }] }), signal: AbortSignal.timeout?.(6000) });
        if (r.ok) return true;
        if (r.status >= 400 && r.status < 500 && r.status !== 429) return false;
      } catch (e) {}
      await new Promise(f => setTimeout(f, 300 + 700 * k));
    }
    return false;
  }
  // Minuterie dans un « worker » : elle continue même si l'onglet passe derrière un autre (musique du blind test, par exemple).
  const tops = new Set(); let relais;
  function tic(f) {
    tops.add(f);
    if (!relais) {
      const tous = () => tops.forEach(g => g());
      try { relais = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),1000)'], { type: 'text/javascript' }))); relais.onmessage = tous; relais.onerror = () => setInterval(tous, 1000); }
      catch (e) { relais = setInterval(tous, 1000); }
    }
    return () => tops.delete(f);
  }
  // Garde l'écran allumé, et le redemande si le système l'a relâché.
  let veille = null;
  async function eveil() { if (document.hidden || veille && !veille.released || !navigator.wakeLock) return; try { veille = await navigator.wakeLock.request('screen'); } catch (e) {} }
  // Écoute un canal et se reconnecte tout seul. status(true/false) dit si la liaison tient.
  // La liaison est testée toutes les 8 s : sans réponse en 4 s, elle est refaite, même si elle semble encore ouverte.
  function listen(topic, onMsg, status) {
    let ws = null, ref = 0, dead = false, ok = false, wait = 400, debut = 0, ping = 0, pong = 0, reprise = 0, battu = 0;
    const dit = x => { if (x !== ok) { ok = x; status(x); } };
    const tx = (t, event, payload) => { try { ws.readyState === 1 && ws.send(JSON.stringify({ topic: t, event, payload, ref: String(++ref), join_ref: '1' })); } catch (e) {} };
    const lache = () => { const v = ws; ws = null; if (v) { v.onopen = v.onmessage = v.onclose = v.onerror = null; try { v.close(); } catch (e) {} } };
    const casse = () => { lache(); dit(false); if (!dead) { reprise = Date.now() + wait; wait = Math.min(5000, wait * 1.7); } };
    const teste = () => { ping = battu = Date.now(); tx('phoenix', 'heartbeat', {}); };
    const open = () => {
      if (dead) return;
      lache(); reprise = 0; debut = Date.now(); ping = 0; pong = battu = debut;
      let me; try { me = ws = new WebSocket(`wss://${HOST}/realtime/v1/websocket?apikey=${KEY}&vsn=1.0.0`); } catch (e) { return casse(); }
      me.onopen = () => tx('realtime:' + topic, 'phx_join', { config: { broadcast: { self: false, ack: false }, presence: { key: '' }, private: false } });
      me.onmessage = e => {
        pong = Date.now(); ping = 0;
        const m = JSON.parse(e.data);
        if (m.topic === 'phoenix') return;
        if (m.event === 'phx_reply' && m.payload.status === 'ok') { wait = 400; dit(true); }
        else if (m.event === 'phx_reply' || m.event === 'phx_error' || m.event === 'phx_close') casse();
        else if (m.event === 'broadcast' && m.payload.event === 'm') onMsg(m.payload.payload);
      };
      me.onclose = me.onerror = casse;
    };
    const veiller = () => {
      const t = Date.now();
      if (dead) return;
      if (!ws) { if (t >= reprise) open(); }
      else if (!ok) { if (t - debut > 7000) casse(); }
      else if (ping) { if (t - ping > 4000) { wait = 400; dit(false); open(); } }
      else if (t - pong > 8000 || t - battu > 10000) teste(); // le serveur coupe après 60 s sans signe de notre part
    };
    const fin = tic(veiller);
    // Au réveil ou au changement de réseau : on teste tout de suite, sans attendre.
    const reveil = () => { if (dead || document.hidden) return; wait = 400; if (!ws || !ok) open(); else if (!ping) { teste(); ping -= 2000; } };
    document.addEventListener('visibilitychange', reveil); addEventListener('online', reveil); addEventListener('pageshow', reveil);
    navigator.connection?.addEventListener?.('change', reveil);
    open();
    const stop = () => { dead = true; fin(); lache(); };
    stop.relance = () => { wait = 400; dit(false); open(); };
    return stop;
  }
  return { send, listen, tic, eveil };
})();
