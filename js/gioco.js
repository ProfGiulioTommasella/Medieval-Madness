// Medieval Madness: motore del gioco (tabellone, pedine, dado, mazzi, punti, classifica).
// I contenuti (caselle, carte, immagini) stanno in js/dati.js.
"use strict";

const ARRIVO = 46;                 // casella del castello
const CHIAVE_SALVATAGGIO = "medievalMadness.partita";   // vecchio salvataggio unico (viene recuperato)
const CHIAVE_PARTITE = "medievalMadness.partite";        // partite salvate per classe
const CHIAVE_AUDIO = "medievalMadness.audio";

// Posizione [riga, colonna] di ogni casella sulla griglia 13×7, come nel tabellone Flippity originale.
// 0 = partenza (carretto), 1–45 = caselle, 46 = castello.
const POS = (() => {
  const p = [];
  p[0] = [0, 5]; p[ARRIVO] = [0, 7];
  [1, 2, 3, 4, 5].forEach((n, i) => p[n] = [0, 4 - i]);
  p[6] = [1, 0];
  [7, 8, 9, 10].forEach((n, i) => p[n] = [2, i]);
  p[11] = [3, 3];
  [12, 13, 14, 15].forEach((n, i) => p[n] = [4, 3 - i]);
  p[16] = [5, 0];
  for (let n = 17; n <= 29; n++) p[n] = [6, n - 17];
  p[30] = [5, 12];
  [31, 32, 33, 34].forEach((n, i) => p[n] = [4, 12 - i]);
  p[35] = [3, 9];
  [36, 37, 38, 39].forEach((n, i) => p[n] = [2, 9 + i]);
  p[40] = [1, 12];
  [41, 42, 43, 44, 45].forEach((n, i) => p[n] = [0, 12 - i]);
  return p;
})();
const CW = 1580 / 13, CH = 638 / 7;   // dimensioni di una cella sul palco

const $ = (s) => document.querySelector(s);
const el = (tag, cls, testo) => { const e = document.createElement(tag); if (cls) e.className = cls; if (testo != null) e.textContent = testo; return e; };

// ------------------------------------------------------------------ stato
let S = null;               // partita in corso
// Nomi preimpostati delle pedine (si possono comunque cambiare nella schermata iniziale)
const NOMI_PEDINE = ["CARCERIERE", "LANCILLOTTO", "BRUNILDE", "CROCIATA", "DON CHISCIOTTE", "PIFFERAIO MAGICO"];
const nomePedina = (i) => NOMI_PEDINE[i] || "Giocatore " + (i + 1);
let sceltaIniziale = GIOCO.pedine.map((_, i) => ({ attivo: i < 2, nome: nomePedina(i), lancio: null }));
let ordineScelto = null;    // ordine sorteggiato (indici pedine)
let animazione = false;     // pedina in movimento o dado che rotola

function nuovaPartita(giocatori, classe) {
  S = {
    id: "p" + Date.now(), classe, creata: Date.now(),
    giocatori: giocatori.map((g) => ({ pedina: g.pedina, nome: g.nome, pos: 0, punti: 0, salta: false, arrivo: null })),
    turno: 0, tirato: false, pescato: false, finita: false, arrivi: 0, ultimoLancio: null,
    mazzi: GIOCO.mazzi.map((m) => ({ ordine: mescola(m.carte.map((_, i) => i)), i: 0 })),
  };
  salva();
}

// ------------------------------------------------------------------ partite salvate (una per classe)
const statoValido = (s) => s && Array.isArray(s.giocatori) && s.giocatori.length && s.mazzi && s.mazzi.length === GIOCO.mazzi.length;
function leggiPartite() {
  let partite = {};
  try { partite = JSON.parse(localStorage.getItem(CHIAVE_PARTITE)) || {}; } catch (e) { partite = {}; }
  // recupera la partita salvata con la versione precedente del gioco
  try {
    const vecchia = JSON.parse(localStorage.getItem(CHIAVE_SALVATAGGIO));
    if (statoValido(vecchia)) {
      const id = "p" + Date.now();
      Object.assign(vecchia, { id, classe: "Partita precedente", creata: Date.now() });
      partite[id] = { stato: vecchia, aggiornata: Date.now() };
      localStorage.setItem(CHIAVE_PARTITE, JSON.stringify(partite));
    }
    localStorage.removeItem(CHIAVE_SALVATAGGIO);
  } catch (e) { /* niente */ }
  for (const id of Object.keys(partite)) if (!statoValido(partite[id].stato)) delete partite[id];
  return partite;
}
function scriviPartite(partite) {
  try { localStorage.setItem(CHIAVE_PARTITE, JSON.stringify(partite)); return true; } catch (e) { return false; }
}
function salva() {
  if (!S || !S.id) return;
  const partite = leggiPartite();
  partite[S.id] = { stato: S, aggiornata: Date.now() };
  if (!scriviPartite(partite)) annuncia("⚠ Impossibile salvare la partita", "Il browser non permette di salvare (navigazione in incognito?).");
}
const formatoData = (ts) => new Date(ts).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" });
const formatoOra = (ts) => new Date(ts).toLocaleString("it-IT", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

function mescola(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const corrente = () => S.giocatori[S.turno];

// ------------------------------------------------------------------ audio (sintetizzato, nessun file)
let suoniAttivi = (() => { try { return localStorage.getItem(CHIAVE_AUDIO) !== "0"; } catch (e) { return true; } })();
let actx = null;
function ctx() {
  if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
  if (actx.state === "suspended") actx.resume();
  return actx;
}
function rumore(t0, durata, volume, freq) {
  const c = ctx(); if (!c) return;
  const buf = c.createBuffer(1, Math.max(1, c.sampleRate * durata), c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2);
  const src = c.createBufferSource(); src.buffer = buf;
  const f = c.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = freq; f.Q.value = 0.8;
  const g = c.createGain(); g.gain.value = volume;
  src.connect(f); f.connect(g); g.connect(c.destination); src.start(c.currentTime + t0);
}
function nota(t0, freq, durata, volume, tipo) {
  const c = ctx(); if (!c) return;
  const o = c.createOscillator(); o.type = tipo || "triangle"; o.frequency.value = freq;
  const g = c.createGain(); const t = c.currentTime + t0;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(volume, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + durata);
  o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + durata + 0.05);
}
const suono = {
  dado() { if (!suoniAttivi) return; for (let i = 0; i < 9; i++) rumore(i * 0.06 + Math.random() * 0.03, 0.05, 0.5, 1800 + Math.random() * 1500); },
  passo() { if (!suoniAttivi) return; nota(0, 520, 0.12, 0.18); nota(0.03, 780, 0.1, 0.1); },
  carta() { if (!suoniAttivi) return; rumore(0, 0.18, 0.6, 3000); rumore(0.08, 0.12, 0.4, 5000); },
  bene() { if (!suoniAttivi) return; nota(0, 660, 0.18, 0.2); nota(0.1, 990, 0.3, 0.2); },
  male() { if (!suoniAttivi) return; nota(0, 300, 0.25, 0.2, "sawtooth"); nota(0.15, 220, 0.35, 0.15, "sawtooth"); },
  fanfara() {
    if (!suoniAttivi) return;
    [[0, 392], [0.15, 523], [0.3, 659], [0.45, 784], [0.75, 659], [0.9, 784]].forEach(([t, f]) => { nota(t, f, 0.35, 0.18, "square"); nota(t, f / 2, 0.35, 0.12); });
  },
};

// ------------------------------------------------------------------ scala del palco
function adatta() {
  const s = Math.min(window.innerWidth / 1600, window.innerHeight / 900);
  $("#palco").style.transform = `scale(${s}) translate(-50%, -50%)`;
  $("#palco").dataset.scala = s;
  $("#ruota").style.display = (window.innerHeight > window.innerWidth * 1.1) ? "flex" : "none";
}
window.addEventListener("resize", adatta);

// ------------------------------------------------------------------ tabellone
function costruisciTabellone() {
  const griglia = $("#griglia");
  griglia.innerHTML = "";
  for (let n = 0; n <= ARRIVO; n++) {
    const [r, c] = POS[n];
    const cella = el("div", "casella");
    cella.dataset.n = n;
    cella.style.left = c * CW + "px"; cella.style.top = r * CH + "px";
    const sfondo = el("div", "sfondo");
    cella.appendChild(sfondo);
    if (n === 0 || n === ARRIVO) {
      cella.classList.add("speciale");
      sfondo.style.backgroundImage = `url("${n === 0 ? GIOCO.partenza : GIOCO.arrivo}")`;
      cella.appendChild(el("span", "etichetta-speciale", n === 0 ? "Partenza" : "Castello · 46"));
    } else {
      const dati = GIOCO.caselle[n - 1];
      if (dati.img) sfondo.style.backgroundImage = `url("${dati.img}")`;
      cella.appendChild(el("span", "numero", n));
      if (dati.testo) {
        const b = el("button", "info", "i");
        b.title = "Istruzioni della casella " + n;
        b.addEventListener("click", (e) => { e.stopPropagation(); apriCasella(n); });
        cella.appendChild(b);
        sfondo.style.cursor = "pointer";
        sfondo.addEventListener("click", () => apriCasella(n));
      }
    }
    griglia.appendChild(cella);
  }
  $("#mazzo-domanda img").src = GIOCO.mazzi[0].simbolo;
  $("#mazzo-imprevisto img").src = GIOCO.mazzi[1].simbolo;
}

function disegnaPedine() {
  const strato = $("#strato-pedine");
  // crea le pedine che mancano
  S.giocatori.forEach((g, i) => {
    let p = strato.querySelector(`.pedina[data-i="${i}"]`);
    if (!p) {
      p = el("div", "pedina"); p.dataset.i = i;
      const img = el("img"); img.src = GIOCO.pedine[g.pedina]; img.alt = g.nome; p.appendChild(img);
      p.addEventListener("pointerdown", iniziaTrascinamento);
      strato.appendChild(p);
    }
  });
  strato.querySelectorAll(".pedina").forEach((p) => { if (+p.dataset.i >= S.giocatori.length) p.remove(); });
  // raggruppa per casella
  const perCasella = {};
  S.giocatori.forEach((g, i) => (perCasella[g.pos] = perCasella[g.pos] || []).push(i));
  for (const [pos, lista] of Object.entries(perCasella)) {
    const [r, c] = POS[pos];
    const k = lista.length;
    const perRiga = k <= 3 ? k : Math.ceil(k / 2);
    lista.forEach((gi, j) => {
      const p = strato.querySelector(`.pedina[data-i="${gi}"]`);
      if (p.classList.contains("trascinata")) return;
      const riga = Math.floor(j / perRiga), col = j % perRiga;
      const quanti = Math.min(perRiga, k - riga * perRiga);
      const passo = quanti > 1 ? 0.62 / (quanti - 1) : 0;
      const x = (c + 0.5 + (quanti > 1 ? -0.31 + col * passo : 0)) * CW;
      const y = (r + (k > 3 ? (riga === 0 ? 0.62 : 0.97) : 0.95)) * CH;
      p.style.left = x + "px"; p.style.top = y + "px";
      p.classList.toggle("piccola", k > 2);
      p.style.zIndex = 2 + riga;
    });
  }
  strato.querySelectorAll(".pedina").forEach((p) => {
    p.classList.toggle("attiva", !S.finita && +p.dataset.i === S.turno);
    const x = S.giocatori[+p.dataset.i];
    p.classList.toggle("ferma", !!(x && x.salta));
    p.classList.toggle("in-prigione", !!(x && x.salta && x.motivo === "prigione"));
  });
}

// trascinare una pedina su un'altra casella (correzioni manuali)
let trascina = null;
function puntoSulTabellone(e) {
  const s = +$("#palco").dataset.scala || 1;
  const r = $("#tabellone").getBoundingClientRect();
  return [(e.clientX - r.left) / s, (e.clientY - r.top) / s];
}
function iniziaTrascinamento(e) {
  if (animazione) return;
  const p = e.currentTarget;
  p.setPointerCapture(e.pointerId);
  trascina = { p, i: +p.dataset.i, mosso: false, x0: e.clientX, y0: e.clientY };
  p.addEventListener("pointermove", muoviTrascinamento);
  p.addEventListener("pointerup", fineTrascinamento);
  p.addEventListener("pointercancel", fineTrascinamento);
}
function muoviTrascinamento(e) {
  if (!trascina) return;
  if (!trascina.mosso && Math.hypot(e.clientX - trascina.x0, e.clientY - trascina.y0) < 6) return;
  trascina.mosso = true;
  trascina.p.classList.add("trascinata");
  const [x, y] = puntoSulTabellone(e);
  trascina.p.style.left = x + "px"; trascina.p.style.top = (y + CH * 0.35) + "px";
  document.querySelectorAll(".casella.bersaglio").forEach((c) => c.classList.remove("bersaglio"));
  const n = casellaInPunto(x, y);
  if (n != null) document.querySelector(`.casella[data-n="${n}"]`).classList.add("bersaglio");
}
function fineTrascinamento(e) {
  if (!trascina) return;
  const { p, i, mosso } = trascina;
  trascina = null;
  p.removeEventListener("pointermove", muoviTrascinamento);
  p.removeEventListener("pointerup", fineTrascinamento);
  p.removeEventListener("pointercancel", fineTrascinamento);
  p.classList.remove("trascinata");
  document.querySelectorAll(".casella.bersaglio").forEach((c) => c.classList.remove("bersaglio"));
  if (mosso) {
    const [x, y] = puntoSulTabellone(e);
    const n = casellaInPunto(x, y);
    if (n != null) impostaPosizione(i, n);
  }
  aggiorna();
}
function casellaInPunto(x, y) {
  const c = Math.floor(x / CW), r = Math.floor(y / CH);
  const n = POS.findIndex((p) => p && p[0] === r && p[1] === c);
  return n >= 0 ? n : null;
}

function impostaPosizione(i, n) {
  const g = S.giocatori[i];
  g.pos = Math.max(0, Math.min(ARRIVO, n));
  if (g.pos === ARRIVO && g.arrivo == null) arrivoAlCastello(i);
  if (g.pos < ARRIVO && g.arrivo != null) { g.arrivo = null; S.arrivi = S.giocatori.filter((x) => x.arrivo != null).length; S.finita = S.arrivi > 0; }
  salva();
}

// ------------------------------------------------------------------ interfaccia
function aggiorna() {
  if (!S) return;
  $("#barra-classe").textContent = S.classe ? `${S.classe} · ${formatoData(S.creata)}` : "";
  $("#barra-classe").classList.toggle("nascosto", !S.classe);
  disegnaPedine();
  const g = corrente();
  $("#turno-pedina").src = GIOCO.pedine[g.pedina];
  $("#turno-nome").textContent = g.nome;
  $("#turno .etichetta").textContent = S.finita ? "Partita finita!" : "Tocca a";
  $("#turno-pedina").classList.toggle("nascosto", S.finita);
  $("#turno-nome").classList.toggle("nascosto", S.finita);
  const dado = $("#dado");
  dado.disabled = S.tirato || S.finita || animazione;
  if (!animazione) disegnaDado(S.ultimoLancio);
  const msg = $("#dado-messaggio");
  if (S.finita) msg.textContent = "Guardate la classifica 🏆";
  else if (!S.tirato) msg.textContent = "Tira il dado!";
  $("#btn-passa").classList.toggle("pronto", S.tirato && !S.finita && !animazione);
  $("#btn-passa").disabled = S.finita;
  GIOCO.mazzi.forEach((m, k) => {
    const resto = m.carte.length - S.mazzi[k].i;
    const b = document.querySelector(`.mazzo[data-mazzo="${k}"]`);
    let conta = b.querySelector(".mazzo-conta");
    if (!conta) { conta = el("span", "mazzo-conta"); b.appendChild(conta); }
    conta.textContent = `ancora ${resto} su ${m.carte.length}`;
    const ok = mazzoConsentito(k);
    b.classList.toggle("chiuso", !ok);
    b.classList.toggle("da-pescare", ok);
  });
  document.querySelectorAll(".casella.evidenziata").forEach((c) => c.classList.remove("evidenziata"));
  if (!S.finita) {
    const c = document.querySelector(`.casella[data-n="${g.pos}"]`);
    if (c && g.pos > 0) c.classList.add("evidenziata");
  }
  disegnaGiocatori();
}

function disegnaGiocatori() {
  const box = $("#giocatori");
  box.innerHTML = "";
  S.giocatori.forEach((g, i) => {
    const d = el("div", "giocatore");
    if (i === S.turno && !S.finita) d.classList.add("attivo");
    if (g.salta) d.classList.add("fermo");
    const img = el("img", "ritratto"); img.src = GIOCO.pedine[g.pedina]; img.alt = "";
    d.appendChild(img);
    d.appendChild(el("div", "nome", g.nome));
    const rigaPos = el("div", "riga");
    const icona = el("span", "icona", g.pos === ARRIVO ? "🏰" : "📍");
    icona.title = g.pos === 0 ? "Partenza" : g.pos === ARRIVO ? "Castello" : "Casella";
    rigaPos.appendChild(icona);
    const meno = el("button", "mini", "◀"); meno.title = "Indietro di una casella";
    meno.onclick = () => { impostaPosizione(i, g.pos - 1); aggiorna(); };
    const val = el("span", "valore", g.pos);
    const piu = el("button", "mini", "▶"); piu.title = "Avanti di una casella";
    piu.onclick = () => { impostaPosizione(i, g.pos + 1); aggiorna(); };
    rigaPos.append(meno, val, piu);
    d.appendChild(rigaPos);
    const rigaPunti = el("div", "riga");
    const lbl = el("span", "icona", "⚜"); lbl.title = "Punti Avanzamento";
    const pm = el("button", "mini", "−"); pm.title = "Togli un Punto Avanzamento";
    pm.onclick = () => cambiaPunti(i, -1);
    const pv = el("span", "valore", g.punti);
    const pp = el("button", "mini", "+"); pp.title = "Aggiungi un Punto Avanzamento";
    pp.onclick = () => cambiaPunti(i, +1);
    const fermo = el("button", "mini" + (g.salta ? " acceso" : ""), "⏸");
    fermo.title = g.salta ? "Salta il prossimo turno (clicca per annullare)" : "Segna: salta il prossimo turno";
    fermo.onclick = () => { g.salta = !g.salta; if (!g.salta) g.motivo = null; salva(); aggiorna(); };
    rigaPunti.append(lbl, pm, pv, pp, fermo);
    d.appendChild(rigaPunti);
    if (g.salta) { const f = el("span", "fermo-etichetta", g.motivo === "prigione" ? "🔒 in prigione" : "⏸ salta il turno"); f.style.gridColumn = "2"; d.appendChild(f); }
    if (g.arrivo != null) d.appendChild(el("span", "arrivato", "🏰"));
    box.appendChild(d);
  });
}

function cambiaPunti(i, delta) {
  S.giocatori[i].punti += delta;
  salva(); aggiorna();
}

function annuncia(testo, piccolo, durata) {
  const a = $("#annuncio");
  a.innerHTML = "";
  a.appendChild(document.createTextNode(testo));
  if (piccolo) a.appendChild(el("span", "piccolo", piccolo));
  a.classList.remove("nascosto");
  a.style.animation = "none"; void a.offsetWidth; a.style.animation = "";
  clearTimeout(annuncia.t);
  annuncia.t = setTimeout(() => a.classList.add("nascosto"), durata || 2200);
}

// ------------------------------------------------------------------ dado e movimento
const PUNTI_DADO = { 1: [5], 2: [3, 7], 3: [3, 5, 7], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
function disegnaDado(n) {
  const f = $("#dado .faccia");
  f.innerHTML = "";
  if (!n) { f.innerHTML = '<span style="grid-area:1/1/4/4;place-self:center;color:#fff;font:800 46px Alegreya,serif">?</span>'; return; }
  for (let k = 1; k <= 9; k++) {
    const s = el("span");
    if (PUNTI_DADO[n].includes(k)) s.className = "punto";
    s.style.gridArea = `${Math.ceil(k / 3)} / ${((k - 1) % 3) + 1}`;
    f.appendChild(s);
  }
}

function tiraDado() {
  if (!S || S.tirato || S.finita || animazione || finestraAperta()) return;
  animazione = true;
  const dado = $("#dado");
  dado.disabled = true;
  dado.classList.add("rotola");
  $("#dado-messaggio").textContent = "…";
  suono.dado();
  let k = 0;
  const giro = setInterval(() => { disegnaDado(1 + Math.floor(Math.random() * 6)); if (++k > 9) fine(); }, 60);
  function fine() {
    clearInterval(giro);
    const n = 1 + Math.floor(Math.random() * 6);
    dado.classList.remove("rotola");
    disegnaDado(n);
    S.ultimoLancio = n; S.tirato = true; S.pescato = false; S.mosso = false;
    salva();
    muovi(S.turno, n);
  }
}

function muovi(i, passi) {
  const g = S.giocatori[i];
  const meta = g.pos + passi;
  const msg = $("#dado-messaggio");
  if (meta > ARRIVO) {
    const serve = ARRIVO - g.pos;
    msg.textContent = `${passi}: serve un ${serve} per il castello. Resti dove sei.`;
    annuncia(`Hai fatto ${passi}…`, `Per entrare nel castello serve esattamente un ${serve}: resti sulla casella ${g.pos}.`);
    animazione = false; aggiorna();
    return;
  }
  msg.textContent = `Hai fatto ${passi}!`;
  aggiorna();
  let fatti = 0;
  const passo = () => {
    g.pos += 1; fatti += 1;
    suono.passo();
    disegnaPedine();
    if (fatti < passi) setTimeout(passo, 260);
    else setTimeout(arrivato, 300);
  };
  setTimeout(passo, 150);
  function arrivato() {
    animazione = false;
    effettiCasella(i);
    salva();
    aggiorna();
    if (g.pos === ARRIVO) { arrivoAlCastello(i); aggiorna(); return; }
    const dati = GIOCO.caselle[g.pos - 1];
    if (dati && dati.testo) setTimeout(() => apriCasella(g.pos), 250);
  }
}

// Caselle che fanno saltare il turno (prigione, lutto): il salto si segna da solo
const fermaIlTurno = (testo) => /salt[\wàèéìíòóùú]*\s+(?:il\s+|un\s+)?turno/i.test(testo) && !/evitare di saltare/i.test(testo);
function effettiCasella(i) {
  const g = S.giocatori[i];
  S.mosso = true;
  if (g.pos < 1 || g.pos >= ARRIVO) return;
  const t = testoDi(GIOCO.caselle[g.pos - 1].testo);
  if (fermaIlTurno(t)) { g.salta = true; g.motivo = /prigione/i.test(t) ? "prigione" : "fermo"; }
  salva();
}

function arrivoAlCastello(i) {
  const g = S.giocatori[i];
  if (g.arrivo != null) return;
  g.arrivo = ++S.arrivi;
  S.finita = true;
  salva();
  suono.fanfara();
  annuncia(`🏰 ${g.nome} ha raggiunto il castello!`, "La partita è finita: ora contano anche i Punti Avanzamento…", 3200);
  setTimeout(apriClassifica, 3000);
}

function passaTurno() {
  if (!S || S.finita || animazione) return;
  chiudiCarta();
  const n = S.giocatori.length;
  let prossimo = (S.turno + 1) % n;
  const saltati = [];
  for (let k = 0; k < n && S.giocatori[prossimo].salta; k++) {
    const x = S.giocatori[prossimo];
    saltati.push(x.motivo === "prigione" ? `🔒 ${x.nome} è in prigione e` : `⏸ ${x.nome}`);
    x.salta = false; x.motivo = null;
    prossimo = (prossimo + 1) % n;
  }
  S.turno = prossimo; S.tirato = false; S.pescato = false; S.mosso = false; S.ultimoLancio = null;
  salva(); aggiorna();
  if (saltati.length) annuncia(saltati.map((x) => x + " salta il turno").join(" · "), `Tocca a ${corrente().nome}`, 3000);
}

// ------------------------------------------------------------------ carte e istruzioni
function finestraAperta() {
  return !$("#velo").classList.contains("nascosto") || !$("#velo-regole").classList.contains("nascosto") ||
    !$("#velo-classifica").classList.contains("nascosto") || !$("#inizio").classList.contains("nascosto");
}

function blocchiInDom(blocchi, contenitore) {
  contenitore.innerHTML = "";
  (blocchi || []).forEach((b) => {
    if (b.t != null) {
      const d = el("div", "blocco-t");
      d.appendChild(el("span", "testo", b.t));
      aggiungiBandierina(d, b.t);
      contenitore.appendChild(d);
    } else if (b.img) { const i = el("img", "foto"); i.src = b.img; i.alt = ""; i.onerror = () => i.remove(); contenitore.appendChild(i); }
    else if (b.video) {
      const v = el("div", "video");
      const f = el("iframe");
      f.src = `https://www.youtube-nocookie.com/embed/${b.video}?rel=0${b.da ? "&start=" + b.da : ""}`;
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.allowFullscreen = true; f.title = "Video";
      const a = el("a", null, "Se il video non parte, aprilo su YouTube ↗");
      a.href = `https://www.youtube.com/watch?v=${b.video}${b.da ? "&t=" + b.da + "s" : ""}`;
      a.target = "_blank"; a.rel = "noopener";
      v.append(f, a);
      contenitore.appendChild(v);
    }
  });
}
// ------------------------------------------------------------------ versione bilingue (alunni NAI)
// Accanto a ogni testo c'è una bandierina: toccandola si sceglie la lingua e la traduzione compare sotto.
const LINGUE = [
  { id: "sq", nome: "Shqip" }, { id: "es", nome: "Español" },
  { id: "fr", nome: "Français" }, { id: "wo", nome: "Wolof" },
];
const bandiera = (l) => `assets/img/bandiere/${l}.svg`;
function traduzione(testo, l) {
  const t = typeof TRADUZIONI !== "undefined" && TRADUZIONI[l] && TRADUZIONI[l][testo];
  return t && t !== testo ? t : null;
}
function aggiungiBandierina(contenitore, testo) {
  if (!LINGUE.some((l) => traduzione(testo, l.id))) return;
  const b = el("button", "lingua");
  b.title = "Traduzione / Përkthimi / Traducción / Traduction / Tekki";
  b.setAttribute("aria-label", "Mostra la traduzione");
  b.innerHTML = '<span class="mondo">🌐</span>';
  b.addEventListener("click", (e) => { e.stopPropagation(); apriMenuLingue(b, contenitore, testo); });
  contenitore.appendChild(b);
}
function apriMenuLingue(bottone, contenitore, testo) {
  const menu = $("#menu-lingue");
  if (!menu.classList.contains("nascosto") && menu.bottone === bottone) { chiudiMenuLingue(); return; }
  menu.innerHTML = "";
  menu.bottone = bottone;
  const attiva = contenitore.querySelector(":scope > .traduzione");
  LINGUE.forEach((l) => {
    if (!traduzione(testo, l.id)) return;
    const o = el("button", "voce-lingua" + (attiva && attiva.dataset.lingua === l.id ? " scelta" : ""));
    o.innerHTML = `<img src="${bandiera(l.id)}" alt=""><span>${l.nome}</span>`;
    o.onclick = (e) => { e.stopPropagation(); mostraTraduzione(bottone, contenitore, testo, l.id); chiudiMenuLingue(); };
    menu.appendChild(o);
  });
  if (attiva) {
    const x = el("button", "voce-lingua", "✕ Solo italiano");
    x.onclick = (e) => { e.stopPropagation(); mostraTraduzione(bottone, contenitore, testo, null); chiudiMenuLingue(); };
    menu.appendChild(x);
  }
  // posizione accanto alla bandierina, in coordinate del palco
  const s = +$("#palco").dataset.scala || 1;
  const p = $("#palco").getBoundingClientRect(), r = bottone.getBoundingClientRect();
  menu.classList.remove("nascosto");
  const w = menu.offsetWidth, h = menu.offsetHeight;
  let x = (r.right - p.left) / s - w, y = (r.bottom - p.top) / s + 6;
  if (y + h > 890) y = (r.top - p.top) / s - h - 6;
  menu.style.left = Math.max(10, x) + "px"; menu.style.top = Math.max(10, y) + "px";
}
function chiudiMenuLingue() { const m = $("#menu-lingue"); m.classList.add("nascosto"); m.bottone = null; }
function mostraTraduzione(bottone, contenitore, testo, l) {
  const vecchia = contenitore.querySelector(":scope > .traduzione");
  if (vecchia) vecchia.remove();
  if (!l) { bottone.innerHTML = '<span class="mondo">🌐</span>'; bottone.classList.remove("attiva"); return; }
  const d = el("div", "traduzione");
  d.dataset.lingua = l;
  d.lang = l;
  const img = el("img"); img.src = bandiera(l); img.alt = "";
  d.append(img, el("span", null, traduzione(testo, l)));
  contenitore.appendChild(d);
  bottone.innerHTML = `<img src="${bandiera(l)}" alt="">`;
  bottone.classList.add("attiva");
}

const testoDi = (blocchi) => (blocchi || []).filter((b) => b.t != null).map((b) => b.t).join("\n");

function apriFinestra({ titolo, simbolo, colore, classe }) {
  $("#carta-titolo").textContent = titolo;
  $("#carta-simbolo").src = simbolo || "";
  $("#carta-simbolo").classList.toggle("nascosto", !simbolo);
  $("#carta-testa").style.background = colore || "";
  $("#carta-testa").className = classe || "";
  ["#carta-opzioni", "#btn-risposta", "#carta-risposta", "#carta-azioni"].forEach((s) => $(s).classList.add("nascosto"));
  $("#velo").classList.remove("nascosto");
  const carta = $("#carta");
  carta.style.animation = "none"; void carta.offsetWidth; carta.style.animation = "";
  $("#carta-corpo").scrollTop = 0;
}

function apriCasella(n) {
  const dati = GIOCO.caselle[n - 1];
  if (!dati || !dati.testo) return;
  apriFinestra({ titolo: `Casella ${n}`, simbolo: dati.img, classe: "istruzioni" });
  blocchiInDom(dati.testo, $("#carta-testo"));
  mostraAzioni(testoDi(dati.testo), { casella: true });
}

// Quali mazzi indica il testo di una casella: [Domanda, Imprevisto]
function mazziRichiesti(testo) {
  const t = testo || "", p = /pesc/i.test(t);
  return [/carta domanda/i.test(t) || (p && /domand/i.test(t)), /carta imprevisto/i.test(t) || (p && /imprevist/i.test(t))];
}
// Si pesca solo dopo aver tirato il dado, solo dal mazzo indicato dalla casella e una volta per turno
function mazzoConsentito(k) {
  if (!S || S.finita || !S.tirato || !S.mosso || S.pescato || animazione) return false;
  const g = corrente();
  if (g.pos < 1 || g.pos >= ARRIVO) return false;
  return mazziRichiesti(testoDi(GIOCO.caselle[g.pos - 1].testo))[k];
}

function pesca(k) {
  if (!S || animazione) return;
  if (!mazzoConsentito(k)) {
    annuncia("Non si può pescare ora", S.pescato ? "In questo turno è già stata pescata una carta." : "Si pesca solo quando la casella lo dice, dopo aver tirato il dado.");
    return;
  }
  S.pescato = true;
  const m = GIOCO.mazzi[k], st = S.mazzi[k];
  if (st.i >= st.ordine.length) { st.ordine = mescola(m.carte.map((_, i) => i)); st.i = 0; annuncia("🔀 Mazzo rimescolato", m.nome); }
  const carta = m.carte[st.ordine[st.i++]];
  salva(); aggiorna();
  suono.carta();
  apriFinestra({ titolo: m.nome, simbolo: m.simbolo, colore: m.colore });
  blocchiInDom(carta.d, $("#carta-testo"));
  const ol = $("#carta-opzioni");
  ol.innerHTML = "";
  if (carta.opzioni) {
    mescola(carta.opzioni.slice()).forEach((o, j) => {
      const li = el("li");
      li.appendChild(el("b", null, String.fromCharCode(65 + j) + ")"));
      li.appendChild(el("span", "testo", o));
      li.dataset.testo = o;
      aggiungiBandierina(li, o);
      ol.appendChild(li);
    });
    ol.classList.remove("nascosto");
  }
  const testoCarta = testoDi(carta.d);
  if (carta.r) {
    $("#btn-risposta").classList.remove("nascosto");
    $("#btn-risposta").onclick = () => {
      $("#btn-risposta").classList.add("nascosto");
      const box = $("#carta-risposta");
      blocchiInDom(carta.r, box);
      box.classList.remove("nascosto");
      segnaOpzioneGiusta(carta);
      suono.bene();
      mostraAzioni(testoCarta + "\n" + testoDi(carta.r), { risposta: true });
      setTimeout(() => box.scrollIntoView({ behavior: "smooth", block: "nearest" }), 50);
    };
  } else {
    mostraAzioni(testoCarta, {});
  }
}

const normalizza = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
function segnaOpzioneGiusta(carta) {
  if (!carta.opzioni) return;
  const primaRiga = testoDi(carta.r).split("\n")[0];
  const risposta = " " + normalizza(primaRiga) + " ";
  const nucleo = " " + normalizza(primaRiga.split(/[!.]/)[0]) + " ";
  const items = [...document.querySelectorAll("#carta-opzioni li")];
  // l'opzione giusta è quella (più lunga) il cui testo compare nella risposta, o che contiene la risposta
  let migliore = null, lung = 0;
  items.forEach((li) => {
    const o = " " + normalizza(li.dataset.testo) + " ";
    if (o.trim() && (risposta.includes(o) || (nucleo.trim() && o.includes(nucleo))) && o.length > lung) { migliore = li; lung = o.length; }
  });
  if (migliore) migliore.classList.add("giusta");
}

// Riconosce nel testo le istruzioni più comuni e propone pulsanti rapidi
const NUMERI = { un: 1, uno: 1, una: 1, due: 2, tre: 3 };
const numero = (s) => NUMERI[s.toLowerCase()] || parseInt(s, 10) || 1;
function mostraAzioni(testo, { casella, risposta }) {
  const box = $("#carta-azioni");
  box.innerHTML = "";
  const t = testo.replace(/[“”]/g, '"');
  const riga = el("div", "azioni-riga");
  const g = corrente();
  const nome = g.nome;

  if (casella) {
    const [dom, imp] = mazziRichiesti(t);
    if (dom && mazzoConsentito(0)) riga.appendChild(bottone("❓ Pesca una Carta Domanda", () => pesca(0), true));
    if (imp && mazzoConsentito(1)) riga.appendChild(bottone("❗ Pesca una Carta Imprevisto", () => pesca(1), true));
  }
  let m;
  if ((m = t.match(/(?:retroced[\wàèéìíòóùú]*|torna[\wàèéìíòóùú]* indietro|indietro)\s+di\s+(una|due|tre|\d)\s+casell/i)) && !/tutti i giocatori/i.test(t)) {
    const k = numero(m[1]);
    riga.appendChild(bottone(`◀ ${nome}: indietro di ${k}`, () => { impostaPosizione(S.turno, g.pos - k); aggiorna(); }));
  }
  if ((m = t.match(/(?:retroced[\wàèéìíòóùú]*|torna[\wàèéìíòóùú]* indietro)\s+di\s+(una|due|\d)\s+casell/i)) && /tutti i giocatori/i.test(t)) {
    const k = numero(m[1]);
    riga.appendChild(bottone(`◀ Tutti indietro di ${k}`, () => {
      S.giocatori.forEach((x, i) => { if (!x.salta && x.pos > 0 && x.pos < ARRIVO) impostaPosizione(i, x.pos - k); }); aggiorna();
    }));
  }
  if ((m = t.match(/avanz[\wàèéìíòóùú]*\s+di\s+(una|due|tre|\d)\s+casell/i))) {
    const k = numero(m[1]);
    riga.appendChild(bottone(`▶ ${nome}: avanti di ${k}`, () => {
      const prima = g.pos; impostaPosizione(S.turno, g.pos + k);
      if (g.pos !== prima) { S.pescato = false; effettiCasella(S.turno); }
      aggiorna();
      if (g.pos !== prima && g.pos < ARRIVO && GIOCO.caselle[g.pos - 1].testo) setTimeout(() => apriCasella(g.pos), 400);
    }));
  }
  if (fermaIlTurno(t)) {
    if (casella && g.salta) {
      const info = el("div", "titoletto", g.motivo === "prigione" ? `🔒 ${nome} è in prigione: salterà il prossimo turno.` : `⏸ ${nome} salterà il prossimo turno.`);
      box.appendChild(info);
      riga.appendChild(bottone("🔓 Usa il lasciapassare (non salta il turno)", () => { g.salta = false; g.motivo = null; salva(); aggiorna(); info.textContent = `🔓 ${nome} ha usato il lasciapassare.`; }));
    } else if (!casella) {
      riga.appendChild(bottone(`⏸ ${nome} salta il prossimo turno`, () => { g.salta = true; g.motivo = /prigione/i.test(t) ? "prigione" : "fermo"; salva(); aggiorna(); }));
    }
  }
  if (/tira[\wàèéìíòóùú]*\s+(?:nuovamente|di nuovo|ancora)/i.test(t)) {
    riga.appendChild(bottone("🎲 Tira di nuovo", () => { S.tirato = false; S.pescato = false; S.mosso = false; S.ultimoLancio = null; salva(); chiudiCarta(); aggiorna(); }, true));
  }
  if (riga.children.length) box.appendChild(riga);

  // Punti Avanzamento
  const guadagno = t.match(/(?:ottien[\wàèéìíòóùú]*|otteng[\wàèéìíòóùú]*|otten[\wàèéìíòóùú]*|guadagn[\wàèéìíòóùú]*|ricev[\wàèéìíòóùú]*|meriti)\s+(?:ben\s+)?(\d|un|uno|una|due|tre)\s+"?punt/i) ||
    t.match(/ne\s+guadagn[\wàèéìíòóùú]*\s+(\d|uno|una)/i);
  const perdita = t.match(/(?:perdi|perde[\wàèéìíòóùú]*|cedi|paghi[^.]{0,40}?con)\s+(\d|un|uno|una|due)\s+"?punt/i) ||
    t.match(/ne\s+(?:perdi|perde[\wàèéìíòóùú]*)\s+(\d|un|uno|una)/i);
  if (guadagno || perdita) {
    const piu = guadagno ? numero(guadagno[1]) : 0;
    const meno = perdita ? numero(perdita[1]) : 0;
    box.appendChild(el("div", "titoletto", risposta ? "Chi ha indovinato? Assegna i Punti Avanzamento ⚜" : "Punti Avanzamento ⚜"));
    const righe = el("div", "azioni-riga");
    if (/tutti i giocatori/i.test(t) && piu && !/risponderanno tutti/i.test(t)) {
      righe.appendChild(bottonePunti(`Tutti +${piu}`, (v) => { S.giocatori.forEach((x) => x.punti += v * piu); }, "piu"));
    }
    // il giocatore di turno per primo
    const ordine = S.giocatori.map((_, i) => i).sort((a, b) => (a === S.turno ? -1 : b === S.turno ? 1 : a - b));
    ordine.forEach((i) => {
      const x = S.giocatori[i];
      const c = el("div", "punti-giocatore" + (i === S.turno ? " attivo" : ""));
      const im = el("img"); im.src = GIOCO.pedine[x.pedina]; im.alt = "";
      c.append(im, el("span", "n", x.nome));
      if (piu) c.appendChild(bottonePunti(`+${piu}`, (v) => { x.punti += v * piu; }, "piu"));
      if (meno) c.appendChild(bottonePunti(`−${meno}`, (v) => { x.punti -= v * meno; }, "meno"));
      righe.appendChild(c);
    });
    box.appendChild(righe);
  }
  box.classList.toggle("nascosto", !box.children.length);
}

// Pulsante dei Punti Avanzamento reversibile: un secondo clic annulla i punti dati.
// Nello stesso riquadro + e − si escludono: cliccando l'altro, il primo viene annullato.
function bottonePunti(testo, cambia, extra) {
  const b = el("button", "azione " + extra, testo);
  b.title = "Assegna i punti";
  b.onclick = () => {
    if (b.classList.contains("fatto")) {
      cambia(-1); b.classList.remove("fatto"); b.title = "Assegna i punti";
    } else {
      b.parentElement.querySelectorAll(":scope > .azione.fatto").forEach((f) => { f.classList.remove("fatto"); f.annulla(); });
      cambia(+1); b.classList.add("fatto"); b.title = "Clicca di nuovo per annullare";
      if (extra === "meno") suono.male(); else suono.bene();
    }
    salva(); aggiorna();
  };
  b.annulla = () => { cambia(-1); b.title = "Assegna i punti"; };
  return b;
}

function bottone(testo, azione, chiudeDopo, extra) {
  const b = el("button", "azione" + (extra ? " " + extra : ""), testo);
  b.onclick = () => {
    if (chiudeDopo) { if (testo.startsWith("🎲")) azione(); else { chiudiCarta(); setTimeout(azione, 120); } return; }
    azione();
    b.disabled = true; b.classList.add("fatto");
    // nella stessa riga di un giocatore, + e − si escludono
    const fratelli = b.parentElement.classList.contains("punti-giocatore") ? b.parentElement.querySelectorAll(".azione") : [];
    fratelli.forEach((f) => { f.disabled = true; });
  };
  return b;
}

function chiudiCarta() { chiudiMenuLingue(); $("#velo").classList.add("nascosto"); $("#carta-testo").innerHTML = ""; $("#carta-risposta").innerHTML = ""; }

// ------------------------------------------------------------------ classifica
function apriClassifica() {
  if (!S) return;
  const righe = S.giocatori.map((g) => ({ g, totale: g.pos + g.punti }))
    .sort((a, b) => b.totale - a.totale || b.g.pos - a.g.pos);
  const t = $("#tabella-classifica");
  t.innerHTML = "<tr><th></th><th></th><th>Giocatore</th><th>Casella</th><th>Punti ⚜</th><th>Totale</th></tr>";
  const medaglie = ["🥇", "🥈", "🥉"];
  let posto = 0, ultimo = null;
  righe.forEach((r, k) => {
    if (r.totale !== ultimo) { posto = k; ultimo = r.totale; }
    const tr = el("tr");
    const im = el("img"); im.src = GIOCO.pedine[r.g.pedina]; im.alt = "";
    const tdImg = el("td"); tdImg.appendChild(im);
    tr.append(el("td", "pos", medaglie[posto] || (posto + 1) + "°"), tdImg, el("td", "nome", r.g.nome + (r.g.arrivo != null ? " 🏰" : "")),
      el("td", null, r.g.pos), el("td", null, (r.g.punti > 0 ? "+" : "") + r.g.punti), el("td", "totale", r.totale));
    t.appendChild(tr);
  });
  $("#velo-classifica").classList.remove("nascosto");
}

// ------------------------------------------------------------------ schermata iniziale
function costruisciScelta() {
  const box = $("#scelta-pedine");
  box.innerHTML = "";
  const ordine = ordineScelto || sceltaIniziale.map((_, i) => i);
  sceltaIniziale.forEach((s, i) => {
    const d = el("div", "scelta" + (s.attivo ? " attiva" : ""));
    const img = el("img"); img.src = GIOCO.pedine[i]; img.alt = "";
    const col = el("div"); col.style.flex = "1"; col.style.minWidth = "0";
    const inp = el("input"); inp.value = s.nome; inp.maxLength = 22; inp.setAttribute("aria-label", "Nome del giocatore");
    inp.addEventListener("input", () => { s.nome = inp.value; });
    inp.addEventListener("click", (e) => { e.stopPropagation(); if (!s.attivo) { s.attivo = true; ordineScelto = null; costruisciScelta(); } });
    col.appendChild(inp);
    const pos = ordine.filter((k) => sceltaIniziale[k].attivo).indexOf(i);
    col.appendChild(el("div", "ordine", s.attivo ? `gioca per ${pos + 1}°` : "tocca per aggiungere"));
    d.append(img, col);
    if (s.lancio && s.attivo) d.appendChild(el("span", "lancio", s.lancio));
    d.addEventListener("click", () => { s.attivo = !s.attivo; ordineScelto = null; sceltaIniziale.forEach((x) => (x.lancio = null)); costruisciScelta(); });
    box.appendChild(d);
  });
}

function sorteggiaOrdine() {
  const attivi = sceltaIniziale.map((s, i) => i).filter((i) => sceltaIniziale[i].attivo);
  if (attivi.length < 2) return;
  suono.dado();
  // ognuno tira il dado; in caso di pareggio si ritira solo tra chi ha pareggiato
  const punteggio = {};
  attivi.forEach((i) => (punteggio[i] = []));
  const risolvi = (gruppo) => {
    gruppo.forEach((i) => punteggio[i].push(1 + Math.floor(Math.random() * 6)));
    const perValore = {};
    gruppo.forEach((i) => (perValore[punteggio[i].at(-1)] = perValore[punteggio[i].at(-1)] || []).push(i));
    Object.values(perValore).forEach((g) => { if (g.length > 1) risolvi(g); });
  };
  risolvi(attivi);
  const confronta = (a, b) => {
    for (let k = 0; k < Math.max(punteggio[a].length, punteggio[b].length); k++) {
      const d = (punteggio[b][k] || 0) - (punteggio[a][k] || 0);
      if (d) return d;
    }
    return 0;
  };
  ordineScelto = attivi.slice().sort(confronta);
  sceltaIniziale.forEach((s, i) => (s.lancio = punteggio[i] ? punteggio[i].join("→") : null));
  costruisciScelta();
}

function inizia() {
  const ordine = (ordineScelto || sceltaIniziale.map((_, i) => i)).filter((i) => sceltaIniziale[i].attivo);
  if (ordine.length < 1) { alert("Scegli almeno una pedina."); return; }
  ctx();
  const classe = $("#classe").value.trim() || "Senza nome";
  nuovaPartita(ordine.map((i) => ({ pedina: i, nome: (sceltaIniziale[i].nome || "").trim() || nomePedina(i) })), classe);
  $("#strato-pedine").innerHTML = "";
  $("#inizio").classList.add("nascosto");
  aggiorna();
  annuncia(`Si parte! Tocca a ${corrente().nome}`, "Tirate il dado, sperate nella buona sorte e buon divertimento!");
}

function mostraInizio() {
  chiudiCarta();
  $("#velo-classifica").classList.add("nascosto");
  $("#data-oggi").textContent = formatoData(Date.now());
  $("#classe").value = "";
  disegnaPartiteSalvate();
  sceltaIniziale.forEach((s) => (s.lancio = null));
  costruisciScelta();
  $("#inizio").classList.remove("nascosto");
}

function disegnaPartiteSalvate() {
  const partite = Object.values(leggiPartite()).sort((a, b) => b.aggiornata - a.aggiornata);
  const ul = $("#elenco-partite");
  ul.innerHTML = "";
  $("#partite-salvate").classList.toggle("nascosto", !partite.length);
  $("#inizio").classList.toggle("con-partite", partite.length > 0);
  partite.forEach(({ stato, aggiornata }) => {
    const li = el("li", "partita" + (stato.finita ? " finita" : ""));
    const info = el("div", "partita-info");
    const titolo = el("div", "partita-classe", stato.classe);
    titolo.appendChild(el("span", "partita-data", " · " + formatoData(stato.creata)));
    info.appendChild(titolo);
    let dettaglio;
    if (stato.finita) {
      const primo = stato.giocatori.slice().sort((a, b) => (b.pos + b.punti) - (a.pos + a.punti))[0];
      dettaglio = `🏆 Finita: vince ${primo.nome}`;
    } else {
      const testa = stato.giocatori.slice().sort((a, b) => b.pos - a.pos)[0];
      dettaglio = `${stato.giocatori.length} giocatori · in testa ${testa.nome} (casella ${testa.pos})`;
    }
    info.appendChild(el("div", "partita-dettaglio", `${dettaglio} · ultima volta ${formatoOra(aggiornata)}`));
    const vai = el("button", "partita-vai", stato.finita ? "🏆 Classifica" : "▶ Riprendi");
    vai.onclick = () => riprendi(stato.id);
    const via = el("button", "partita-elimina", "🗑");
    via.title = "Elimina questa partita";
    via.onclick = () => {
      if (!confirm(`Eliminare la partita della classe ${stato.classe} del ${formatoData(stato.creata)}?`)) return;
      const tutte = leggiPartite(); delete tutte[stato.id]; scriviPartite(tutte);
      disegnaPartiteSalvate();
    };
    li.append(info, vai, via);
    ul.appendChild(li);
  });
}

function riprendi(id) {
  const voce = leggiPartite()[id];
  if (!voce) return;
  S = voce.stato;
  if (S.mosso === undefined) S.mosso = !!S.tirato;
  // se nel frattempo il numero di carte è cambiato, rimescola
  S.mazzi.forEach((st, k) => { if (st.ordine.length !== GIOCO.mazzi[k].carte.length) { st.ordine = mescola(GIOCO.mazzi[k].carte.map((_, i) => i)); st.i = 0; } });
  ctx();
  $("#strato-pedine").innerHTML = "";
  $("#inizio").classList.add("nascosto");
  aggiorna();
  if (S.finita) apriClassifica();
  else annuncia(`Bentornati, ${S.classe}!`, `Tocca a ${corrente().nome}`);
}

// ------------------------------------------------------------------ avvio
function avvia() {
  document.title = GIOCO.titolo;
  $("#barra-titolo").textContent = GIOCO.titolo;
  $("#inizio-logo").src = GIOCO.logo;
  costruisciTabellone();
  adatta();

  $("#dado").addEventListener("click", tiraDado);
  $("#btn-passa").addEventListener("click", passaTurno);
  document.querySelectorAll(".mazzo").forEach((b) => b.addEventListener("click", () => pesca(+b.dataset.mazzo)));
  $("#carta-chiudi").addEventListener("click", chiudiCarta);
  $("#velo").addEventListener("click", (e) => { if (e.target.id === "velo") chiudiCarta(); });
  const apriRegole = () => $("#velo-regole").classList.remove("nascosto");
  $("#btn-regole").addEventListener("click", apriRegole);
  $("#btn-regole-2").addEventListener("click", apriRegole);
  $("#btn-classifica").addEventListener("click", apriClassifica);
  document.querySelectorAll(".pergamena .chiudi").forEach((b) => b.addEventListener("click", () => b.closest("[id^=velo]").classList.add("nascosto")));
  ["#velo-regole", "#velo-classifica"].forEach((s) => $(s).addEventListener("click", (e) => { if (e.target === $(s)) $(s).classList.add("nascosto"); }));
  $("#btn-audio").addEventListener("click", () => {
    suoniAttivi = !suoniAttivi;
    try { localStorage.setItem(CHIAVE_AUDIO, suoniAttivi ? "1" : "0"); } catch (e) { /* niente */ }
    $("#btn-audio").textContent = suoniAttivi ? "🔊" : "🔇";
  });
  $("#btn-audio").textContent = suoniAttivi ? "🔊" : "🔇";
  // Schermo intero (con le varianti per Safari/iPad); se il browser non lo permette, i pulsanti si nascondono
  const radice = document.documentElement;
  const chiediSchermo = radice.requestFullscreen || radice.webkitRequestFullscreen;
  const esciSchermo = document.exitFullscreen || document.webkitExitFullscreen;
  const aSchermoIntero = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
  const alternaSchermo = () => {
    if (aSchermoIntero()) { esciSchermo.call(document); return; }
    try { const r = chiediSchermo.call(radice); if (r && r.catch) r.catch(() => {}); } catch (e) { /* niente */ }
  };
  const aggiornaSchermo = () => {
    const pieno = aSchermoIntero();
    $("#btn-schermo").textContent = pieno ? "✕ Esci" : "⛶ Schermo intero";
    $("#btn-schermo").title = pieno ? "Esci dallo schermo intero (F)" : "Schermo intero (F)";
    $("#btn-schermo-2").classList.toggle("nascosto", pieno);
  };
  if (chiediSchermo) {
    $("#btn-schermo").addEventListener("click", alternaSchermo);
    $("#btn-schermo-2").addEventListener("click", alternaSchermo);
    document.addEventListener("fullscreenchange", aggiornaSchermo);
    document.addEventListener("webkitfullscreenchange", aggiornaSchermo);
    aggiornaSchermo();
  } else {
    $("#btn-schermo").classList.add("nascosto");
    $("#btn-schermo-2").classList.add("nascosto");
  }
  $("#btn-menu").addEventListener("click", () => { salva(); mostraInizio(); });
  $("#btn-ordine").addEventListener("click", sorteggiaOrdine);
  $("#btn-inizia").addEventListener("click", inizia);

  document.addEventListener("click", (e) => { if (!e.target.closest("#menu-lingue")) chiudiMenuLingue(); });
  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT") return;
    if (e.key === "Escape" && !$("#menu-lingue").classList.contains("nascosto")) { chiudiMenuLingue(); return; }
    if (e.key === "Escape") {
      chiudiCarta();
      $("#velo-regole").classList.add("nascosto");
      $("#velo-classifica").classList.add("nascosto");
    } else if (e.key === " " && !finestraAperta()) { e.preventDefault(); tiraDado(); }
    else if (e.key === "Enter" && !finestraAperta()) { e.preventDefault(); passaTurno(); }
    else if ((e.key === "f" || e.key === "F") && !e.ctrlKey && !e.metaKey && !e.altKey && chiediSchermo) alternaSchermo();
  });

  mostraInizio();
}

avvia();
