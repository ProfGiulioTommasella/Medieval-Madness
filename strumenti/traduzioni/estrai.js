// Elenca tutti i testi italiani del gioco (istruzioni delle caselle, domande, opzioni, risposte)
// in strumenti/traduzioni/testi-italiani.json e segnala quelli ancora senza traduzione.
// Uso: node strumenti/traduzioni/estrai.js
const fs = require("fs"), path = require("path");
const radice = path.join(__dirname, "..", "..");
const GIOCO = new Function(fs.readFileSync(path.join(radice, "js/dati.js"), "utf8") + "\nreturn GIOCO;")();
const testi = [];
const aggiungi = (t) => { if (t && !testi.includes(t)) testi.push(t); };
const blocchi = (b) => (b || []).forEach((x) => aggiungi(x.t));
GIOCO.caselle.forEach((c) => blocchi(c.testo));
GIOCO.mazzi.forEach((m) => m.carte.forEach((c) => { blocchi(c.d); (c.opzioni || []).forEach(aggiungi); blocchi(c.r); }));
fs.writeFileSync(path.join(__dirname, "testi-italiani.json"), JSON.stringify(testi, null, 1) + "\n");
console.log(`${testi.length} testi in testi-italiani.json`);
for (const l of ["sq", "es", "fr", "wo"]) {
  const f = path.join(__dirname, l + ".json");
  const tr = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : {};
  const mancano = testi.filter((t) => !tr[t]);
  console.log(`${l}: ${mancano.length ? mancano.length + " testi da tradurre" : "completo"}`);
}
