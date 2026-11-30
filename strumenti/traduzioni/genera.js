// Rigenera js/traduzioni.js a partire da sq.json, es.json, fr.json e wo.json (chiave = testo italiano esatto).
// Uso: node strumenti/traduzioni/genera.js
const fs = require("fs"), path = require("path");
const testi = JSON.parse(fs.readFileSync(path.join(__dirname, "testi-italiani.json"), "utf8"));
const out = {};
for (const l of ["sq", "es", "fr", "wo"]) {
  const tr = JSON.parse(fs.readFileSync(path.join(__dirname, l + ".json"), "utf8"));
  out[l] = {};
  for (const t of testi) if (tr[t]) out[l][t] = tr[t];
}
fs.writeFileSync(path.join(__dirname, "..", "..", "js/traduzioni.js"),
  "// Traduzioni per gli alunni NAI (generato da strumenti/traduzioni/genera.js: modificare i file .json lì).\n" +
  "// La chiave è il testo italiano esatto di js/dati.js.\n" +
  "const TRADUZIONI = " + JSON.stringify(out, null, 1) + ";\n");
console.log("js/traduzioni.js aggiornato:", Object.entries(out).map(([l, m]) => `${l} ${Object.keys(m).length}`).join(", "));
