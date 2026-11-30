#!/usr/bin/env python3
"""Importa un gioco "Board Game" di Flippity in questo progetto.

Uso:
    python3 strumenti/importa.py righe.json manifest.json cartella_immagini

- righe.json      righe del foglio Google (scheda "Content"), una lista di liste di celle
- manifest.json   per ogni URL di immagine: {"ok": true, "file": "nome.ext"} se scaricata
- cartella_immagini  dove stanno i file scaricati

Scrive js/dati.js e copia le immagini (ridimensionate) in assets/img/.
Le immagini che non è stato possibile scaricare vengono elencate in strumenti/immagini-mancanti.txt.
"""
import json, os, re, sys, shutil
from PIL import Image, ImageSequence

RADICE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Correzioni di refusi evidenti nel foglio originale
CORREZIONI = [
    ("rirtatti", "ritratti"),
    ("ubricachi", "ubriachi"),
    ("purtoppo", "purtroppo"),
    ("Minnesaanger", "Minnesänger"),
    ("che salta i piaceri", "che esalta i piaceri"),
    ("Il canto gregoriano poteva essere talvolta accompagnata", "Il canto gregoriano poteva essere talvolta accompagnato"),
    ('questa "dono"', 'questo "dono"'),
    ("sopratutto", "soprattutto"),
    ("in tutti modi", "in tutti i modi"),
    ("sull''Inno", "sull'Inno"),
    ("perchè", "perché"),
    ("Perchè", "Perché"),
    ("  ", " "),
]


def leggi_righe(percorso):
    righe = [[c.strip() for c in r] for r in json.load(open(percorso, encoding="utf8"))]
    gioco = {"titolo": righe[0][0], "caselle": {}, "mazzi": [], "pedine": []}
    modo = mazzo = None
    for r in righe[1:]:
        k = r[0]
        cella = lambda i: r[i] if len(r) > i else ""
        if k == "Game Board Design":
            modo = "tabellone"; continue
        if k.startswith("Card Deck"):
            mazzo = {"colore": "", "simbolo": "", "carte": []}; gioco["mazzi"].append(mazzo); modo = "mazzo"; continue
        if k == "Board Game Materials":
            modo = "materiali"; continue
        if modo == "tabellone" and k != "Space":
            gioco["caselle"][k] = {"img": cella(1), "testo": cella(2)}
        elif modo == "mazzo":
            if k == "Color": mazzo["colore"] = cella(1)
            elif k == "Symbol": mazzo["simbolo"] = cella(1)
            elif k != "Deck": mazzo["carte"].append({"d": cella(1), "r": cella(2)})
        elif modo == "materiali" and k.startswith("Token") and cella(1):
            gioco["pedine"].append(cella(1))
    return gioco


class Immagini:
    """Copia le immagini scaricate in assets/img con nomi leggibili, ridimensionandole."""

    def __init__(self, manifest, cartella):
        self.m = json.load(open(manifest))
        self.cartella = cartella
        self.fatte = {}
        self.mancanti = []

    def prendi(self, url, nome, lato_max):
        url = url.strip()
        if not url:
            return None
        if url in self.fatte:
            return self.fatte[url]
        v = self.m.get(url)
        if not v or not v.get("ok"):
            self.mancanti.append((nome, url))
            self.fatte[url] = None
            return None
        sorgente = os.path.join(self.cartella, v["file"])
        im = Image.open(sorgente)
        if im.format == "GIF" and getattr(im, "n_frames", 1) > 1:
            dest = nome + ".gif"
            self._gif(im, sorgente, os.path.join(RADICE, dest), lato_max)
        else:
            im.seek(0)
            alfa = im.mode in ("RGBA", "LA", "P") and ("transparency" in im.info or im.mode in ("RGBA", "LA"))
            im = im.convert("RGBA" if alfa else "RGB")
            im.thumbnail((lato_max, lato_max), Image.LANCZOS)
            if alfa:
                dest = nome + ".png"
                im.save(os.path.join(RADICE, dest), optimize=True)
            else:
                dest = nome + ".jpg"
                im.save(os.path.join(RADICE, dest), quality=84, optimize=True, progressive=True)
        self.fatte[url] = dest
        return dest

    def _gif(self, im, sorgente, dest, lato_max):
        w, h = im.size
        if max(w, h) <= lato_max and os.path.getsize(sorgente) < 2_500_000:
            shutil.copyfile(sorgente, dest)
            return
        scala = min(1, lato_max / max(w, h))
        dim = (max(1, round(w * scala)), max(1, round(h * scala)))
        fotogrammi, durate = [], []
        for f in ImageSequence.Iterator(im):
            fotogrammi.append(f.convert("RGBA").resize(dim, Image.LANCZOS))
            durate.append(f.info.get("duration", 80))
        fotogrammi[0].save(dest, save_all=True, append_images=fotogrammi[1:], duration=durate,
                           loop=im.info.get("loop", 0), disposal=2, optimize=True)


VIDEO_RE = re.compile(r"\[\[https?://(?:youtu\.be/|www\.youtube\.com/watch\?v=)([\w-]{11})[^\]]*\]\]")
IMG_RE = re.compile(r"\[\[Image:([^\]]*)\]\]", re.I)


def converti_testo(t, imm, nome):
    """Testo Flippity -> lista di blocchi: {"t": testo} | {"img": percorso} | {"video": id, "da": secondi}"""
    if not t:
        return None
    for a, b in CORREZIONI:
        t = t.replace(a, b)
    t = re.sub(r"\]\]\s*([A-E]\) )", r"]]<BR>\1", t)          # opzione attaccata a un'immagine o video
    inizio = 0
    m = re.search(r"dal minuto (\d+)'(\d\d)", t)
    if m:
        inizio = int(m.group(1)) * 60 + int(m.group(2))
    blocchi, n_img = [], 0
    pos = 0
    token = re.compile(IMG_RE.pattern + "|" + VIDEO_RE.pattern, re.I)
    for m in token.finditer(t):
        if m.start() > pos:
            blocchi.append({"t": t[pos:m.start()]})
        if m.group(1) is not None:
            n_img += 1
            p = imm.prendi(m.group(1), f"{nome}-{n_img}", 800)
            if p:
                blocchi.append({"img": p})
        else:
            v = {"video": m.group(2)}
            if inizio:
                v["da"] = inizio
            blocchi.append(v)
        pos = m.end()
    if pos < len(t):
        blocchi.append({"t": t[pos:]})
    # testo: <BR> -> a capo, spazi puliti
    usciti = []
    for b in blocchi:
        if "t" in b:
            s = re.sub(r"\s*<BR>\s*", "\n", b["t"], flags=re.I)
            s = re.sub(r"[ \t]+", " ", s).strip(" ")
            if s.strip():
                usciti.append({"t": s.strip()})
        else:
            usciti.append(b)
    return usciti


def separa_opzioni(blocchi):
    """Toglie dalla domanda le righe "A) ...", "B) ..." per poterle mescolare a ogni pescata."""
    if not blocchi:
        return blocchi, None
    opzioni = []
    nuovi = []
    for b in blocchi:
        if "t" not in b:
            nuovi.append(b); continue
        righe = b["t"].split("\n")
        tenute = []
        for r in righe:
            m = re.match(r"^([A-E])\)\s*(.+)$", r.strip())
            if m:
                opzioni.append(m.group(2).strip())
            else:
                tenute.append(r)
        if any(x.strip() for x in tenute):
            nuovi.append({"t": "\n".join(tenute).strip()})
    return nuovi, (opzioni if len(opzioni) >= 2 else None)


def main():
    righe, manifest, cartella = sys.argv[1:4]
    g = leggi_righe(righe)
    for sub in ("assets/img/caselle", "assets/img/carte", "assets/img/pedine", "js"):
        os.makedirs(os.path.join(RADICE, sub), exist_ok=True)
    imm = Immagini(manifest, cartella)

    dati = {"titolo": g["titolo"]}
    dati["logo"] = imm.prendi(g["caselle"]["Logo"]["img"], "assets/img/logo", 700)
    dati["partenza"] = imm.prendi(g["caselle"]["Start"]["img"], "assets/img/caselle/partenza", 480)
    dati["arrivo"] = imm.prendi(g["caselle"]["Finish"]["img"], "assets/img/caselle/arrivo", 480)
    dati["pedine"] = [imm.prendi(u, f"assets/img/pedine/pedina-{i}", 300) for i, u in enumerate(g["pedine"], 1)]

    caselle = []
    for n in range(1, 46):
        c = g["caselle"][str(n)]
        caselle.append({
            "img": imm.prendi(c["img"], f"assets/img/caselle/casella-{n:02d}", 480),
            "testo": converti_testo(c["testo"], imm, f"assets/img/carte/casella-{n:02d}"),
        })
    dati["caselle"] = caselle

    nomi = [("domanda", "Carta Domanda", "#2f5d9e"), ("imprevisto", "Carta Imprevisto", "#3f7d3a")]
    dati["mazzi"] = []
    for (chiave, titolo, colore), mz in zip(nomi, g["mazzi"]):
        carte = []
        for i, c in enumerate(mz["carte"], 1):
            d, opz = separa_opzioni(converti_testo(c["d"], imm, f"assets/img/carte/{chiave}-{i:02d}-d"))
            carta = {"d": d}
            if opz:
                carta["opzioni"] = opz
            r = converti_testo(c["r"], imm, f"assets/img/carte/{chiave}-{i:02d}-r")
            if r:
                carta["r"] = r
            carte.append(carta)
        dati["mazzi"].append({
            "id": chiave, "nome": titolo, "colore": colore,
            "simbolo": imm.prendi(mz["simbolo"], f"assets/img/mazzo-{chiave}", 500),
            "carte": carte,
        })

    js = ("// Contenuti del gioco: caselle, carte e immagini.\n"
          "// Generato da strumenti/importa.py a partire dal foglio Flippity originale, ma si può modificare a mano.\n"
          "// Blocchi di testo: {t: \"testo\"} · {img: \"percorso\"} · {video: \"ID YouTube\", da: secondi}\n"
          "// Le carte con \"opzioni\" mostrano le risposte A, B, C... mescolate a ogni pescata.\n"
          "const GIOCO = " + json.dumps(dati, ensure_ascii=False, indent=1) + ";\n")
    open(os.path.join(RADICE, "js/dati.js"), "w", encoding="utf8").write(js)

    with open(os.path.join(RADICE, "strumenti/immagini-mancanti.txt"), "w", encoding="utf8") as f:
        f.write("Immagini del foglio originale che non è stato possibile recuperare (link non più funzionanti):\n\n")
        for nome, url in imm.mancanti:
            f.write(f"{os.path.basename(nome)}\t{url}\n")
    print("caselle", len(caselle), "carte", [len(m["carte"]) for m in dati["mazzi"]], "mancanti", len(imm.mancanti))
    for nome, url in imm.mancanti:
        print("  manca", os.path.basename(nome), url[:90])


if __name__ == "__main__":
    main()
