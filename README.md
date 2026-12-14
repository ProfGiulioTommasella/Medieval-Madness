# Medieval Madness

*by prof. Giulio Tommasella*

Gioco dell'oca sulla musica e la storia del Medioevo, per la LIM, il PC o il tablet.
È la versione autonoma del gioco creato con Flippity: stesso tabellone, stesse caselle e stesse carte, ma tutte
le immagini sono salvate dentro il repository, quindi **non spariscono più** quando un sito esterno le cancella.

> Benvenuti in questo viaggio attraverso i secoli bui! Facendo affidamento sulle vostre conoscenze musicali e
> storiche, superate tutti gli ostacoli per portarvi in salvo nel castello più vicino.

## Come si gioca

- Nella schermata iniziale si scelgono le pedine (da 2 a 6 giocatori o squadre). I nomi sono già preimpostati
  (CARCERIERE, LANCILLOTTO, BRUNILDE, CROCIATA, DON CHISCIOTTE, PIFFERAIO MAGICO) ma si possono cambiare;
  per modificarli in modo permanente basta cambiare `NOMI_PEDINE` all'inizio di `js/gioco.js`.
  **🎲 Sorteggia l'ordine** fa tirare il dado a ognuno: inizia chi fa il numero più alto (in caso di pareggio si ritira).
- A turno si clicca sul **dado** (o si preme la barra spaziatrice): la pedina avanza da sola e, se la casella ha la
  **ⓘ**, le istruzioni si aprono automaticamente.
- Sotto le istruzioni compaiono dei pulsanti rapidi: *Pesca una Carta Domanda/Imprevisto*, *indietro di 2*,
  *salta il prossimo turno*, *tira di nuovo*, *+2 / −1 Punti Avanzamento* per ogni giocatore…
- **Carte Domanda** (mazzo blu, ?) e **Carte Imprevisto** (mazzo verde, !) si pescano cliccando sul mazzo,
  ma solo dopo che la pedina si è spostata, solo dal mazzo indicato dalla casella e una volta per turno
  (il mazzo da pescare lampeggia, gli altri sono grigi). Non escono
  doppioni finché il mazzo non è finito. Nelle domande a risposta multipla **le opzioni cambiano ordine a ogni pescata**;
  con **✓ Mostra la risposta** si vede la soluzione (l'opzione giusta diventa verde) e si assegnano i punti.
  I pulsanti dei punti si possono ricliccare per annullare un clic sbagliato.
- Si passa al giocatore successivo con **Passa il turno ▶** (o Invio). Chi ha il ⏸ acceso salta il turno da solo.
- Chi finisce in **prigione** (casella 18) o deve osservare il lutto (casella 30) salta il turno in automatico
  (pedina grigia, 🔒 per la prigione); chi ha un lasciapassare lo usa con il pulsante 🔓 sotto le istruzioni.
  Per le carte che fanno saltare il turno c'è il pulsante ⏸.
- Per entrare nel castello serve il numero esatto per arrivare a 46; altrimenti si resta fermi.
- La partita finisce quando il primo arriva al castello. La **🏆 Classifica** somma casella raggiunta e Punti Avanzamento.

**⛶ Schermo intero** (in alto a destra, nella schermata iniziale o con il tasto F) nasconde le barre del browser;
si esce con lo stesso pulsante o con Esc.

Correzioni manuali: le pedine si possono **trascinare** su qualsiasi casella; nei riquadri dei giocatori
◀ ▶ spostano di una casella, − + cambiano i Punti Avanzamento e ⏸ segna il turno da saltare.
**Partite salvate per classe.** Nella schermata iniziale si scrive il nome della classe (per esempio *2ªA*); la data si
mette da sola. La partita si salva dopo ogni mossa, anche chiudendo il browser, e compare nell'elenco **Partite salvate**
sotto il logo, con data di inizio, ultima volta giocata e chi è in testa: basta **▶ Riprendi** alla lezione successiva.
Si possono tenere partite di classi diverse contemporaneamente; 🗑 elimina quelle che non servono più. Il pulsante
**🏠 Inizio** torna alla schermata iniziale senza perdere la partita in corso.
Attenzione: le partite restano su quel computer e in quel browser (non funzionano in incognito, né sui PC che
cancellano i dati del browser allo spegnimento).
Le regole complete sono nel pulsante **📜 Regole** e nel [PDF originale](assets/Medieval-Madness-istruzioni.pdf).

## Versione bilingue per gli alunni NAI

Accanto a ogni testo (istruzioni delle caselle, domande, opzioni e risposte) c'è una piccola 🌐: toccandola si
sceglie la lingua (**Shqip**, **Español**, **Français**, **Wolof**) e la traduzione compare subito sotto il testo
italiano, con la bandierina. Si può scegliere una lingua diversa per ogni testo, oppure tornare a *Solo italiano*.
Sui testi che non cambiano nelle altre lingue (numeri, nomi latini come *Organum*) la bandierina non compare.

Le traduzioni stanno in `strumenti/traduzioni/sq.json`, `es.json`, `fr.json` e `wo.json` (chiave = testo italiano
esatto). Dopo averle corrette si rigenera `js/traduzioni.js` con `node strumenti/traduzioni/genera.js`.
Se si cambiano o aggiungono testi in `js/dati.js`, prima si aggiorna l'elenco con `node strumenti/traduzioni/estrai.js`
(che dice quanti testi mancano per ogni lingua) e poi si traducono le voci nuove.
Le bandiere sono di [flag-icons](https://github.com/lipis/flag-icons) (licenza MIT).

## Pubblicarlo con GitHub Pages

1. Nel repository apri **Settings → Pages**.
2. In *Build and deployment* scegli **Deploy from a branch**, branch `main`, cartella `/ (root)`.
3. Dopo un minuto il gioco è online all'indirizzo `https://profgiuliotommasella.github.io/Medieval-Madness/`.

Si può anche giocare offline aprendo `index.html` nel browser (i video YouTube richiedono internet).

Dopo una modifica ai file in `js/` o `css/`, aumenta di uno il numero `?v=` nelle righe di `index.html` che li
caricano: così i browser scaricano subito la versione nuova.

## Controllo automatico dei video

Le immagini sono tutte nel repository, ma gli 8 video restano su YouTube e potrebbero essere rimossi.
Ogni lunedì mattina l'azione [`controlla-video.yml`](.github/workflows/controlla-video.yml) controlla che siano
ancora online e incorporabili (e che non manchi nessuna immagine). Se qualcosa non va, apre una segnalazione
nella scheda **Issues** del repository e GitHub te la manda per e-mail. Si può lanciare anche a mano da
**Actions → Controllo video e immagini → Run workflow**.

Nota: GitHub sospende le azioni programmate dei repository in cui non succede nulla per 60 giorni; in quel caso
basta riattivarla dalla scheda **Actions**.

## Modificare caselle e carte

Tutti i contenuti stanno in [`js/dati.js`](js/dati.js): per ogni casella l'immagine e le istruzioni, per ogni carta
la domanda, le eventuali opzioni (`"opzioni"`, vengono mescolate) e la risposta. I testi sono divisi in blocchi:

```js
{ "t": "testo (\n per andare a capo)" }
{ "img": "assets/img/carte/nome.jpg" }
{ "video": "IGVQJeWNozE", "da": 83 }   // ID YouTube, "da" = secondo da cui partire (facoltativo)
```

Per sostituire un video basta cambiare il suo ID (le 11 lettere dopo `youtu.be/`).
Per aggiungere un'immagine si mette il file in `assets/img/carte/` e si aggiunge un blocco `img`.

## Struttura

```
index.html                 pagina del gioco (con il testo delle regole)
css/stile.css              grafica
js/dati.js                 contenuti: caselle, carte, immagini, video (da modificare liberamente)
js/gioco.js                motore: tabellone, pedine, dado, mazzi, punti, classifica, suoni, bandierine
js/traduzioni.js           traduzioni (generato da strumenti/traduzioni/genera.js)
assets/img/bandiere/       bandiere delle lingue (flag-icons, MIT)
strumenti/traduzioni/      testi italiani e traduzioni in albanese, spagnolo, francese, wolof
assets/img/caselle/        le 45 caselle, partenza e castello
assets/img/carte/          immagini di istruzioni, domande e risposte
assets/img/pedine/         le 6 pedine
assets/Medieval-Madness-istruzioni.pdf   istruzioni originali
strumenti/importa.py       importa un gioco "Board Game" di Flippity (righe del foglio + immagini scaricate)
strumenti/controlla-video.mjs   controllo di video e immagini (usato dall'azione settimanale)
strumenti/immagini-mancanti.txt immagini del foglio originale che non era più possibile recuperare
```

I suoni (dado, carte, passi, fanfara) sono generati dal browser, senza file audio.
