// Controlla che i video YouTube usati nel gioco siano ancora disponibili e incorporabili,
// e che tutte le immagini citate in js/dati.js esistano nel repository.
// Uso: node strumenti/controlla-video.mjs   (esce con codice 1 se trova problemi)
// Lo esegue ogni settimana .github/workflows/controlla-video.yml.
import { readFileSync, existsSync } from "node:fs";

const dati = readFileSync(new URL("../js/dati.js", import.meta.url), "utf8");
const GIOCO = new Function(dati + "\nreturn GIOCO;")();

// dove compare ogni video e ogni immagine
const video = new Map(), immagini = new Map();
const segna = (mappa, chiave, dove) => { if (!mappa.has(chiave)) mappa.set(chiave, []); mappa.get(chiave).push(dove); };
const scorri = (blocchi, dove) => (blocchi || []).forEach((b) => {
  if (b.video) segna(video, b.video, dove);
  if (b.img) segna(immagini, b.img, dove);
});
GIOCO.caselle.forEach((c, i) => { if (c.img) segna(immagini, c.img, `casella ${i + 1}`); scorri(c.testo, `casella ${i + 1}`); });
GIOCO.mazzi.forEach((m) => m.carte.forEach((c, i) => { scorri(c.d, `${m.nome} n. ${i + 1}`); scorri(c.r, `${m.nome} n. ${i + 1} (risposta)`); }));
[GIOCO.logo, GIOCO.partenza, GIOCO.arrivo, ...GIOCO.pedine, ...GIOCO.mazzi.map((m) => m.simbolo)].forEach((p) => p && segna(immagini, p, "grafica"));

const problemi = [];
for (const [id, dove] of video) {
  const url = `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent("https://www.youtube.com/watch?v=" + id)}`;
  let stato;
  for (let tentativo = 0; tentativo < 3 && typeof stato !== "number"; tentativo++) {
    try { stato = (await fetch(url)).status; } catch (e) { stato = "errore di rete"; await new Promise((r) => setTimeout(r, 3000)); }
  }
  if (typeof stato !== "number") { console.error(`? ${id}  non controllato (errore di rete)`); continue; }
  const esito = stato === 200 ? "ok"
    : stato === 401 || stato === 403 ? "non più incorporabile (l'autore ha disattivato l'incorporamento o l'ha reso privato)"
    : stato === 404 || stato === 400 ? "rimosso o privato"
    : `risposta inattesa (${stato})`;
  console.error(`${esito === "ok" ? "✔" : "✘"} ${id}  ${dove.join(", ")}  ${esito}`);
  if (esito !== "ok") problemi.push(`- **${dove.join(", ")}**: video [${id}](https://www.youtube.com/watch?v=${id}) ${esito}`);
}
for (const [p, dove] of immagini) {
  if (!existsSync(new URL("../" + p, import.meta.url))) problemi.push(`- **${dove.join(", ")}**: manca il file \`${p}\``);
}

if (problemi.length) {
  console.log("Il controllo settimanale ha trovato questi problemi:\n");
  console.log(problemi.join("\n"));
  console.log("\nPer sostituire un video basta cambiare il suo ID (le 11 lettere dopo `youtu.be/`) in `js/dati.js`.");
  process.exit(1);
}
console.error(`Tutto a posto: ${video.size} video e ${immagini.size} immagini controllati.`);
