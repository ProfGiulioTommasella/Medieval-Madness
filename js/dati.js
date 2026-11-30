// Contenuti del gioco: caselle, carte e immagini.
// Generato da strumenti/importa.py a partire dal foglio Flippity originale, ma si può modificare a mano.
// Blocchi di testo: {t: "testo"} · {img: "percorso"} · {video: "ID YouTube", da: secondi}
// Le carte con "opzioni" mostrano le risposte A, B, C... mescolate a ogni pescata.
const GIOCO = {
 "titolo": "Medieval Madness",
 "logo": "assets/img/logo.png",
 "partenza": "assets/img/caselle/partenza.png",
 "arrivo": "assets/img/caselle/arrivo.png",
 "pedine": [
  "assets/img/pedine/pedina-1.png",
  "assets/img/pedine/pedina-2.png",
  "assets/img/pedine/pedina-3.png",
  "assets/img/pedine/pedina-4.png",
  "assets/img/pedine/pedina-5.png",
  "assets/img/pedine/pedina-6.png"
 ],
 "caselle": [
  {
   "img": "assets/img/caselle/casella-01.png",
   "testo": null
  },
  {
   "img": "assets/img/caselle/casella-02.png",
   "testo": [
    {
     "t": "Pesca una carta domanda."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-03.jpg",
   "testo": [
    {
     "t": "In qualità di novizio/a, sarai sicuramente pieno di domande."
    },
    {
     "t": "Pescane una!"
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-04.png",
   "testo": [
    {
     "t": "Pesca una carta domanda."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-05.jpg",
   "testo": [
    {
     "t": "Da grande volevi fare il cavaliere/la regina, ma i tuoi genitori ti hanno portato al monastero per diventare novizio/a."
    },
    {
     "img": "assets/img/carte/casella-05-1.jpg"
    },
    {
     "t": "La vita è imprevedibile, pesca una carta imprevisto."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-06.png",
   "testo": [
    {
     "t": "Pesca una carta domanda."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-07.gif",
   "testo": [
    {
     "t": "Dopo ben 2 anni di assedio i crociati conquistano Acri!"
    },
    {
     "img": "assets/img/carte/casella-07-1.gif"
    },
    {
     "t": "Per festeggiare tutti i giocatori ottengono un \"Punto Avanzamento\"."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-02.png",
   "testo": [
    {
     "t": "Pesca una carta imprevisto."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-09.jpg",
   "testo": [
    {
     "t": "Federico I Barbarossa cede al tuo monastero il controllo su Castel Baradello e la Torre di Olonio"
    },
    {
     "img": "assets/img/carte/casella-09-1.jpg"
    },
    {
     "t": "Congratulazioni, ottieni un \"Punto Avanzamento\"."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-10.png",
   "testo": [
    {
     "t": "Pesca una carta domanda."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-11.gif",
   "testo": [
    {
     "t": "Sul tuo cammino trovi il famoso Capitano di ventura Alberico da Barbiano!"
    },
    {
     "t": "Com'è usanza, devi cedergli il passo.\nRetrocedi di una casella."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-12.png",
   "testo": [
    {
     "t": "Pesca una carta domanda."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-01.png",
   "testo": [
    {
     "t": "Pesca una carta domanda."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-14.gif",
   "testo": [
    {
     "t": "Enrico II di Sassonia, per celebrare la sua incoronazione a Re dei Franchi Orientali il 07/06/1002...impone una nuova tassa."
    },
    {
     "img": "assets/img/carte/casella-14-1.jpg"
    },
    {
     "t": "Per pagarla perdi un \"Punto Avanzamento\"."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-15.png",
   "testo": [
    {
     "t": "Pesca una carta domanda."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-16.jpg",
   "testo": [
    {
     "t": "Scegli un avversario e fagli pescare una carta domanda.\nSe sbaglia, perderà un \"Punto Avanzamento\", se indovina ne guadagnerà uno."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-17.png",
   "testo": [
    {
     "t": "Pesca una carta imprevisto."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-18.jpg",
   "testo": [
    {
     "t": "Hai provato a trafugare delle reliquie sacre dalla Terrasanta, ma sei stato scoperto."
    },
    {
     "img": "assets/img/carte/casella-18-1.gif"
    },
    {
     "t": "Finisci in prigione e salti un turno."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-02.png",
   "testo": [
    {
     "t": "Pesca una carta domanda."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-01.png",
   "testo": [
    {
     "t": "Pesca una carta domanda."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-21.jpg",
   "testo": [
    {
     "t": "Che fortuna, un pozzo lungo la strada per dissetarsi."
    },
    {
     "img": "assets/img/carte/casella-21-1.jpg"
    },
    {
     "t": "Tira nuovamente i dadi."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-04.png",
   "testo": [
    {
     "t": "Pesca una carta imprevisto."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-23.gif",
   "testo": [
    {
     "t": "Sei capitato in mezzo alla guerra tra Milano e Lodi (1107-1111)"
    },
    {
     "img": "assets/img/carte/casella-23-1.gif"
    },
    {
     "t": "Per evitare di rimanere bloccato, paghi il capitano di Milano con un \"Punto Avanzamento\" per garantirti il passaggio."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-01.png",
   "testo": [
    {
     "t": "Pesca una carta domanda."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-25.jpg",
   "testo": [
    {
     "t": "Che fortuna, Matilde di Canossa (contessa, duchessa, marchesa e vicaria imperiale!) passava di qua con la carrozza e ti offre un passaggio."
    },
    {
     "img": "assets/img/carte/casella-25-1.jpg"
    },
    {
     "t": "Avanza di due caselle."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-26.jpg",
   "testo": [
    {
     "t": "Ti sei lasciato crescere troppo i capelli ma l'Abate se n'è accorto!"
    },
    {
     "img": "assets/img/carte/casella-26-1.jpg"
    },
    {
     "t": "Scegli il tuo taglio, passa dal barbiere e per pagarlo perdi un \"Punto Avanzamento\"."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-04.png",
   "testo": [
    {
     "t": "Pesca una carta imprevisto."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-28.jpg",
   "testo": [
    {
     "t": "Il condottiero Bartolomeo Colleoni elargisce una lauta somma al tuo monastero."
    },
    {
     "img": "assets/img/carte/casella-28-1.jpg"
    },
    {
     "t": "E' ora di essere generosi, scegli un avversario che guadagnerà un \"Punto Avanzamento\"."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-12.png",
   "testo": [
    {
     "t": "Pesca una carta domanda."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-30.jpg",
   "testo": [
    {
     "t": "13/02/1130: E' morto il Papa Onorio II."
    },
    {
     "img": "assets/img/carte/casella-30-1.jpg"
    },
    {
     "t": "In quanto religioso, devi osservare il lutto e saltare un turno."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-10.png",
   "testo": [
    {
     "t": "Pesca una carta domanda."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-01.png",
   "testo": [
    {
     "t": "Pesca una carta domanda."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-02.png",
   "testo": [
    {
     "t": "Pesca una carta imprevisto."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-34.jpg",
   "testo": [
    {
     "t": "La strada è bloccata da mercenari di Federico II di Svevia."
    },
    {
     "img": "assets/img/carte/casella-34-1.jpg"
    },
    {
     "t": "Dovrai trovare un altro modo per passare...\nTorna indietro di due caselle."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-06.png",
   "testo": [
    {
     "t": "Pesca una carta domanda."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-36.jpg",
   "testo": [
    {
     "t": "Scegli un avversario e fagli pescare una carta imprevisto.\nP.S. Le indicazioni della carta estratta ricadranno positivamente o negativamente solo sull’avversario scelto"
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-01.png",
   "testo": [
    {
     "t": "Pesca una carta domanda."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-38.jpg",
   "testo": [
    {
     "t": "Sei capitato nel mezzo dell'assedio di Milano (30/05/1161 - 28/02/1162). Le truppe di Federico I Barbarossa sconfiggeranno le truppe di Milano e distruggeranno la città..."
    },
    {
     "img": "assets/img/carte/casella-38-1.jpg"
    },
    {
     "t": "Meglio darsela a gambe levate, quindi tutti i giocatori - a parte quelli fermi un turno - retrocedono di una casella (senza subire eventuali \"conseguenze\" come prigione, ecc..)"
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-12.png",
   "testo": [
    {
     "t": "Pesca una carta domanda."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-06.png",
   "testo": [
    {
     "t": "Pesca una carta imprevisto. (Ricorda, da qui in poi per vincere devi ottenere col dado il giusto numero che ti consente di arrivare a \"46\")."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-41.jpg",
   "testo": [
    {
     "t": "Sei vicino alla vittoria! Troppo vicino, la nobiltà ti è contraria."
    },
    {
     "img": "assets/img/carte/casella-41-1.jpg"
    },
    {
     "t": "Retrocedi di una casella."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-04.png",
   "testo": [
    {
     "t": "Pesca una carta domanda."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-43.jpg",
   "testo": [
    {
     "t": "Con tutti quei manoscritti da leggere e copiare, la tua vista peggiora tantissimo e siccome la medicina non è ancora evoluta non puoi curarti."
    },
    {
     "img": "assets/img/carte/casella-43-1.jpg"
    },
    {
     "t": "Per cui torni indietro di una casella, ma siccome è una condizione diffusissima tra i monaci puoi scegliere un avversario che retroceda con te di una casella."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-01.png",
   "testo": [
    {
     "t": "Pesca una carta domanda."
    }
   ]
  },
  {
   "img": "assets/img/caselle/casella-45.png",
   "testo": null
  }
 ],
 "mazzi": [
  {
   "id": "domanda",
   "nome": "Carta Domanda",
   "colore": "#2f5d9e",
   "simbolo": "assets/img/mazzo-domanda.png",
   "carte": [
    {
     "d": [
      {
       "t": "Per convenzione, quali sono gli anni di inizio e fine del Medioevo?"
      }
     ],
     "r": [
      {
       "t": "476 d.C. - 1492!"
      },
      {
       "img": "assets/img/carte/domanda-01-r-1.jpg"
      },
      {
       "t": "Se hai indovinato, ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "I canti gregoriani potevano essere eseguiti da cori misti (voci maschili e femminili).\nVero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Falso!"
      },
      {
       "img": "assets/img/carte/domanda-02-r-1.jpg"
      },
      {
       "t": "Essendo eseguito dai monaci, erano esclusivamente voci maschili.\nSe hai indovinato ottieni 1 \"Punto Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Papa Gregorio Magno riunì tutti i canti che si dovevano utilizzare durante le funzioni in un libro, chiamato:"
      }
     ],
     "opzioni": [
      "Antiphonarius Mille",
      "Codex Gregoriano",
      "Antiphonarius Cento",
      "Codex Papalis"
     ],
     "r": [
      {
       "t": "Antiphonarius Cento!"
      },
      {
       "img": "assets/img/carte/domanda-03-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Il librone creato da Papa Gregorio Magno con tutti i canti da eseguire nelle funzioni, era custodito dove?"
      }
     ],
     "r": [
      {
       "t": "Nella Basilica di San Pietro, a Roma!"
      },
      {
       "img": "assets/img/carte/domanda-04-r-1.jpg"
      },
      {
       "t": "Era legato all'altare della Basilica con una catena d'oro.\nSe hai indovinato ottieni 2 \"Punti Avanzamento\" altrimenti ne perdi 1."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Che fine ha fatto il librone creato da Papa Gregorio Magno con tutti i canti da eseguire nelle funzioni?"
      }
     ],
     "opzioni": [
      "è bruciato in un incendio",
      "è custodito nei sotterranei di una chiesa a Roma",
      "è stato trafugato dai barbari",
      "non si sa"
     ],
     "r": [
      {
       "t": "Trafugato dai barbari!"
      },
      {
       "img": "assets/img/carte/domanda-05-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Come si chiamavano i monaci addetti alla copiatura dei vari codici e manoscritti?"
      }
     ],
     "opzioni": [
      "copisti",
      "copiatori",
      "cistercensi",
      "amanuensi",
      "francescani"
     ],
     "r": [
      {
       "t": "Amanuensi!"
      },
      {
       "img": "assets/img/carte/domanda-06-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Come si chiamava il luogo del monastero dove i monaci creavano e copiavano i vari manoscritti?"
      }
     ],
     "opzioni": [
      "Chiostro",
      "Scriptorium",
      "Sala del Capitolo",
      "Calefattorio",
      "Refettorio"
     ],
     "r": [
      {
       "t": "Scriptorium!"
      },
      {
       "img": "assets/img/carte/domanda-07-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Quanto durava la Schola Cantorum Romana, altra istituzione introdotta da Papa Gregorio Magno?"
      }
     ],
     "opzioni": [
      "15 anni",
      "7 anni",
      "5 anni",
      "9 anni"
     ],
     "r": [
      {
       "t": "9 anni!"
      },
      {
       "img": "assets/img/carte/domanda-08-r-1.jpg"
      },
      {
       "t": "Dopotutto, se dovevi imparare tutti i canti a memoria non potevi sperare che durasse meno!\nSe hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "All'inizio, i \"neumi\" erano solo dei segni posti sopra il testo che dovevano suggerire all'esecutore l'andamento della melodia.\nVero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Vero!"
      },
      {
       "img": "assets/img/carte/domanda-09-r-1.jpg"
      },
      {
       "t": "Se hai indovinato guadagni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Il canto gregoriano poteva essere talvolta accompagnato dagli strumenti.\nVero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Falso! La Chiesa riteneva che l'uso di strumenti distraesse dalla preghiera!"
      },
      {
       "img": "assets/img/carte/domanda-10-r-1.png"
      },
      {
       "t": "Se hai indovinato ottieni 1 \"Punto Avanzamento\" altrimenti ne perdi 1."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Il canto gregoriano era scritto in:"
      }
     ],
     "opzioni": [
      "latino",
      "francese",
      "italiano",
      "volgare"
     ],
     "r": [
      {
       "t": "Latino! La lingua ufficiale della Chiesa."
      },
      {
       "img": "assets/img/carte/domanda-11-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 1 \"Punto Avanzamento\" altrimenti ne perdi 1."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Il canto gregoriano aveva un ritmo che viene definito:"
      }
     ],
     "opzioni": [
      "misurato",
      "lento",
      "libero",
      "veloce"
     ],
     "r": [
      {
       "t": "Libero! (non esisteva il \"ritmo misurato\", perché si credeva che fosse un concetto legato alla vita terrena, poco adatto alla dimensione spirituale del canto)"
      },
      {
       "img": "assets/img/carte/domanda-12-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 2 \"Punti Avanzamento\" altrimenti ne perdi 1."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Il canto gregoriano era un canto polifonico.\nVero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Falso! Era un canto monodico, ovvero tutti eseguivano all'unisono la stessa melodia."
      },
      {
       "img": "assets/img/carte/domanda-13-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 2 \"Punti Avanzamento\" altrimenti ne perdi 1."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Un canto gregoriano in cui un solista dialoga con il coro si definisce:"
      }
     ],
     "opzioni": [
      "Antifonale",
      "Dialogico",
      "Responsoriale",
      "Polifonico"
     ],
     "r": [
      {
       "t": "Responsoriale!"
      },
      {
       "img": "assets/img/carte/domanda-14-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 3 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Un canto gregoriano in cui il coro è diviso in due parti che si alternano si definisce:"
      }
     ],
     "opzioni": [
      "Antifonale",
      "Dialogico",
      "Responsoriale",
      "Polifonico"
     ],
     "r": [
      {
       "t": "Antifonale!"
      },
      {
       "img": "assets/img/carte/domanda-14-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 3 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Nel canto gregoriano delle origini non era fondamentale che ad ogni sillaba corrispondesse solo una nota.\nVero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Falso! Il canto gregoriano viene definito \"sillabico\" proprio perché ad ogni sillaba deve corrispondere solo una nota!"
      },
      {
       "img": "assets/img/carte/domanda-16-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 3 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Attorno a quale anno Guido d'Arezzo introduce i nomi delle note?"
      }
     ],
     "r": [
      {
       "img": "assets/img/carte/domanda-17-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 1 \"Punto Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Guido d'Arezzo, con la sua riforma del sistema di scrittura musicale, fissa il numero dei righi da utilizzare. Quanti erano e come si definiva questo sistema?"
      }
     ],
     "r": [
      {
       "t": "4 righi = tetragramma!"
      },
      {
       "img": "assets/img/carte/domanda-18-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 2 \"Punti Avanzamento\" altrimenti ne perdi 1."
      }
     ]
    },
    {
     "d": [
      {
       "t": "La forma dei neumi, dopo Guido d'Arezzo, diviene:"
      }
     ],
     "opzioni": [
      "triangolare",
      "romboidale o quadrata",
      "tonda",
      "rettangolare"
     ],
     "r": [
      {
       "t": "Romboidale o quadrata!"
      },
      {
       "t": "Se hai indovinato ottieni 1 \"punto Avanzamento\", altrimenti ne perdi 1."
      }
     ]
    },
    {
     "d": [
      {
       "t": "I neumi nel gregoriano indicavano sia l'altezza che la durata della nota.\nVero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Falso! La notazione gregoriana non prevedeva l'indicazione della durata."
      },
      {
       "t": "Se hai indovinato ottieni 1 \"Punto Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Guido d'Arezzo prende i nomi delle note dall'Inno a San...?"
      }
     ],
     "opzioni": [
      "Francesco",
      "Giovanni",
      "Pietro",
      "Marco"
     ],
     "r": [
      {
       "t": "San Giovanni!"
      },
      {
       "img": "assets/img/carte/domanda-21-r-1.png"
      },
      {
       "t": "Se hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Le note introdotte da Guido d'Arezzo erano:"
      }
     ],
     "opzioni": [
      "6",
      "7",
      "5",
      "9"
     ],
     "r": [
      {
       "t": "6! Ut, Re, Mi, Fa, Sol, La."
      },
      {
       "img": "assets/img/carte/domanda-22-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 2 \"Punti Avanzamento\", altrimenti ne perdi 1."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Guido d'Arezzo stabilisce anche l'utilizzo delle chiavi musicali. Introduce infatti la chiave di violino.\nVero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Falso! Inizialmente si usavano due chiavi, la chiave di Do e di Fa."
      },
      {
       "t": "Se hai indovinato ottieni 3 \"Punti Avanzamento\", altrimenti ne perdi 1."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Ugolino da Forlì, per venire incontro alle esigenze delle melodie sempre più ricche, introdusse la nota \"Si\" solo nel corso del:"
      }
     ],
     "opzioni": [
      "'300",
      "'600",
      "'400",
      "'800"
     ],
     "r": [
      {
       "t": "Nel corso del '400!"
      },
      {
       "img": "assets/img/carte/domanda-24-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 3 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Giovan Battista Doni cambia la nota \"Ut\" in \"Do\" (probabilmente usando le iniziali del suo cognome) solo nel corso del:"
      }
     ],
     "opzioni": [
      "'300",
      "'600",
      "'400",
      "'800"
     ],
     "r": [
      {
       "t": "Nel corso del '600!"
      },
      {
       "img": "assets/img/carte/domanda-25-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 3 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Nella forma di polifonia più antica, detta \"Organum\", le due voci procedono vicine senza distaccarsi molto l'una dall'altra.\nVero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Vero!"
      },
      {
       "t": "Se hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Il maestro Leoninus era uno dei maggiori compositori di:"
      }
     ],
     "opzioni": [
      "Organum",
      "Discantus"
     ],
     "r": [
      {
       "t": "Organum!"
      },
      {
       "t": "Se hai indovinato ottieni 1 \"Punto Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Il maestro Perotinus era uno dei maggiori compositori di:"
      }
     ],
     "opzioni": [
      "Organum",
      "Discantus"
     ],
     "r": [
      {
       "t": "Discantus!"
      },
      {
       "img": "assets/img/carte/domanda-28-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 1 \"Punto Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Il \"Discantus\", era una forma monodica tipica del canto gregoriano. Vero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Falso!"
      },
      {
       "img": "assets/img/carte/domanda-29-r-1.jpg"
      },
      {
       "t": "Era una delle prime forme polifoniche.\nSe hai indovinato, oltre ad ottenere 1 \"Punto Avanzamento\", al prossimo lancio di dadi nel caso esca 1 o 2 puoi scegliere di ritirare il dado."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Nel \"Discantus\", le voci procedono per \"moto contrario\" (seguono direzioni opposte).\nVero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Vero!"
      },
      {
       "img": "assets/img/carte/domanda-29-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 1 \"Punto Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "I maestri Leoninus e Perotinus erano i massimi esponenti di quale scuola polifonica medioevale:"
      }
     ],
     "opzioni": [
      "Schola Cantorum Romana",
      "Scuola di Notre-Dame a Parigi",
      "Scuola Veneziana",
      "Schola Cantorum Latina"
     ],
     "r": [
      {
       "t": "La Scuola di Notre-Dame a Parigi!"
      },
      {
       "img": "assets/img/carte/domanda-31-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "All'epoca le cattedrali erano delle istituzioni, definite \"scuole\", in cui si insegnavano esclusivamente discipline legate alla Chiesa.\nVero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Falso!"
      },
      {
       "img": "assets/img/carte/domanda-32-r-1.jpg"
      },
      {
       "t": "Si insegnavano infatti molte materie diverse, dalla musica alla matematica, all'astronomia ecc...\nSe hai indovinato ottieni 2 \"Punti Avanzamento\", altrimenti ne perdi 1."
      }
     ]
    },
    {
     "d": [
      {
       "t": "In Francia, la Scuola della Cattedrale di Notre-Dame è famosa anche per aver introdotto:"
      }
     ],
     "opzioni": [
      "gli strumenti nelle funzioni sacre",
      "due organi contemporaneamente",
      "una notazione mensurale (=che indicava la durata)",
      "le messe in volgare"
     ],
     "r": [
      {
       "t": "Una notazione mensurale, ovvero che indicasse anche la durata e non solo l'altezza delle note. Era complicatissima, ma era pur sempre un inizio!"
      },
      {
       "img": "assets/img/carte/domanda-33-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Una tra queste 4 forme polifoniche non era ancora utilizzata nel Medioevo. Quale?"
      }
     ],
     "opzioni": [
      "Mottetto",
      "Melodramma",
      "Conductus",
      "Rondello"
     ],
     "r": [
      {
       "t": "Il Melodramma è una forma teatrale successiva!"
      },
      {
       "t": "Se hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Il \"Rondello\" è una forma polifonica medioevale, ancora oggi utilizzata (con un altro nome).\nVero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Vero! Oggi è noto come \"canone\""
      },
      {
       "img": "assets/img/carte/domanda-35-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "La \"Lauda\" poteva essere talvolta accompagnata dagli strumenti.\nVero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Vero!"
      },
      {
       "img": "assets/img/carte/domanda-36-r-1.jpg"
      },
      {
       "t": "A differenza delle austere forme gregoriane, questa forma poteva essere accompagnata allo scopo di coinvolgere maggiormente durante le funzioni la gente comune.\nSe hai indovinato, ottieni 1 \"Punto Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "La \"Lauda\" era scritta in:"
      }
     ],
     "opzioni": [
      "latino",
      "francese",
      "italiano",
      "volgare"
     ],
     "r": [
      {
       "t": "Volgare!"
      },
      {
       "t": "Se hai indovinato ottieni 2 \"Punti Avanzamento\", altrimenti ne perdi 1."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Per quale forma musicale è famoso San Francesco d'Assisi?"
      }
     ],
     "r": [
      {
       "t": "La \"Lauda\"!"
      },
      {
       "img": "assets/img/carte/domanda-38-r-1.jpg"
      },
      {
       "t": "Se hai indovinato, guadagni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Una di queste figure non è tipica della tradizione musicale profana medievale. Quale?:"
      }
     ],
     "opzioni": [
      "Trovatori",
      "Minnesänger",
      "Aèdi",
      "Trovieri"
     ],
     "r": [
      {
       "t": "Gli aèdi erano i cantori nell'antica Grecia."
      },
      {
       "img": "assets/img/carte/domanda-39-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Nel Medioevo, per via dell'egemonia della Chiesa, si diffonde una tradizione musicale esclusivamente sacra.\nVero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Falso! La tradizione profana, anche se esclusivamente orale, è altrettanto ricca di forme musicali."
      },
      {
       "img": "assets/img/carte/domanda-40-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Una di queste non è una forma musicale profana medioevale. Quale?"
      }
     ],
     "opzioni": [
      "Caccia",
      "Madrigale Polifonico",
      "Ballata",
      "Oratorio"
     ],
     "r": [
      {
       "t": "L'oratorio è una forma musicale sacra che nasce nella seconda metà del '500."
      },
      {
       "img": "assets/img/carte/domanda-41-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Gli studenti che giravano per le corti e le città europee per consolidare la propria formazione, responsabili della diffusione di molta musica profana, venivano definiti:"
      }
     ],
     "opzioni": [
      "menestrelli",
      "girovaghi",
      "viandanti",
      "goliardi"
     ],
     "r": [
      {
       "t": "Goliardi!"
      },
      {
       "img": "assets/img/carte/domanda-42-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "I testi di musica profana medioevale, prima che si diffondesse la tradizione colta del \"Madrigale\", avevano come temi l'amore, la natura e il vino.\nVero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Vero!"
      },
      {
       "img": "assets/img/carte/domanda-43-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 1 \"Punto Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "In quale città è custodito il manoscritto originale dei \"Carmina Burana\"?"
      }
     ],
     "opzioni": [
      "Brandeburgo",
      "Monaco di Baviera",
      "Lipsia",
      "Francoforte"
     ],
     "r": [
      {
       "t": "Monaco di Baviera!"
      },
      {
       "t": "Se hai indovinato, ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Come si chiama la più celebre raccolta di canti profani medievali?"
      }
     ],
     "opzioni": [
      "Carmina Profana",
      "Carmina Burana",
      "Carmina Cantina",
      "Carmina Annalis"
     ],
     "r": [
      {
       "t": "Carmina Burana!"
      },
      {
       "img": "assets/img/carte/domanda-45-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 1 \"Punto Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Uno di questi strumenti medievali non veniva suonato con l'arco. Quale?"
      }
     ],
     "opzioni": [
      "la Ribeca",
      "la Viella",
      "la Ghironda",
      "la Cetra"
     ],
     "r": [
      {
       "t": "La Ghironda!"
      },
      {
       "img": "assets/img/carte/domanda-46-r-1.png"
      },
      {
       "t": "Se hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "La lira non era più diffusa in epoca medievale.\nVero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Falso! Veniva ancora largamente usata, soprattutto nella versione detta \"Lira Bizantina\"."
      },
      {
       "img": "assets/img/carte/domanda-47-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 1 \"Punto Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "L'organo nel medioevo era uno strumento diffuso solo ed esclusivamente nelle chiese, per via delle sue dimensioni.\nVero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Falso!"
      },
      {
       "img": "assets/img/carte/domanda-48-r-1.jpg"
      },
      {
       "t": "Esisteva una versione dell'organo, detto \"Portativo\", che poteva essere trasportata ed era molto diffuso in tutta Europa fino al 1.400.\nSe hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "L'organo è classificato come uno strumento appartenente alla famiglia:"
      }
     ],
     "opzioni": [
      "delle Tastiere a canne",
      "delle Tastiere ad aria",
      "degli strumenti a Fiato",
      "delle Tastiere a corde"
     ],
     "r": [
      {
       "t": "Tastiere ad Aria!"
      },
      {
       "img": "assets/img/carte/domanda-49-r-1.jpg"
      },
      {
       "t": "Questa era facile, se hai indovinato ottieni 1 \"Punto Avanzamento\", altrimenti ne perdi 1."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Quale di queste componenti non faceva parte dell'organo?"
      }
     ],
     "opzioni": [
      "Mantice",
      "Cordiera",
      "Pulsantiera",
      "Pedaliera"
     ],
     "r": [
      {
       "t": "Cordiera!"
      },
      {
       "img": "assets/img/carte/domanda-50-r-1.jpg"
      },
      {
       "t": "Se hai indovinato, ottieni 1 \"Punto Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "A quell'epoca, il violino esisteva già?"
      }
     ],
     "r": [
      {
       "t": "No! (si usava la Viella, un antenato del violino)"
      },
      {
       "img": "assets/img/carte/domanda-51-r-1.jpg"
      },
      {
       "t": "Se hai risposto correttamente guadagni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Durante il Medioevo era già in uso il nostro attuale calendario, quello \"gregoriano\".\nVero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Falso! Dal 46 a.C. fino alla prima metà del '500 era in vigore il calendario \"giuliano\", promulgato da Giulio Cesare."
      },
      {
       "img": "assets/img/carte/domanda-52-r-1.jpg"
      },
      {
       "t": "Se hai risposto correttamente, guadagni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "La ghironda è classificata come uno strumento a:"
      }
     ],
     "opzioni": [
      "corde pizzicate",
      "corde strofinate",
      "manovella",
      "corde percosse"
     ],
     "r": [
      {
       "t": "A corde strofinate!"
      },
      {
       "img": "assets/img/carte/domanda-46-r-1.png"
      },
      {
       "t": "Se hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Il luogo dove in una chiesa solitamente si posizionava il coro, il direttore e la consolle dell'organo, viene definito:"
      }
     ],
     "opzioni": [
      "àbside",
      "transetto",
      "pùlpito",
      "cantorìa"
     ],
     "r": [
      {
       "t": "Cantorìa!"
      },
      {
       "img": "assets/img/carte/domanda-54-r-1.jpg"
      },
      {
       "t": "Questa era facile, se hai indovinato guadagni 1 \"Punto Avanzamento\", altrimenti ne perdi 1."
      }
     ]
    },
    {
     "d": [
      {
       "t": "I centri di maggior attività musicale in questo periodo sono:"
      }
     ],
     "opzioni": [
      "le piazze",
      "le chiese e i monasteri",
      "le corti regali",
      "i teatri"
     ],
     "r": [
      {
       "t": "Le chiese e i monasteri!"
      },
      {
       "img": "assets/img/carte/domanda-55-r-1.jpg"
      },
      {
       "t": "Se hai indovinato, ottieni 1 \"Punto Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Di origini antichissime (Persia, VII sec. a.C.), lo strumento a corda detto \"salterio\" si diffuse dapprima in Spagna, dove fu introdotto:"
      }
     ],
     "opzioni": [
      "dagli Spagnoli",
      "dai Normanni",
      "dagli Arabi",
      "dai cavalieri templari"
     ],
     "r": [
      {
       "t": "Dagli Arabi"
      },
      {
       "img": "assets/img/carte/domanda-56-r-1.jpg"
      },
      {
       "t": "Difatti la dominazione spagnola degli arabi durò otto secoli, dal 711 al 1492. Se hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Nel medioevo non esistevano strumenti a tastiera.\nVero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Falso! Oltre all'organo, un esempio può essere il clavisimbalum, antenato del clavicembalo, comparso attorno alla metà del '300."
      },
      {
       "img": "assets/img/carte/domanda-57-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "L'organo con più canne al mondo attualmente si trova ad Atlantic City, presso il Boardwalk Hall Auditorium. Recentemente sono state scoperte altre due canne nei registri gravi, portando il numero totale a:"
      }
     ],
     "opzioni": [
      "12.745 canne",
      "7.412 canne",
      "33.116 canne",
      "20.623 canne"
     ],
     "r": [
      {
       "t": "33.116!"
      },
      {
       "img": "assets/img/carte/domanda-58-r-1.jpg"
      },
      {
       "t": "Costruito tra il 1929 e il 1932, purtroppo non è più completamente operativo per la complessità e il costo stimato del restauro (11,5 milioni).\nSe hai indovinato, guadagni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Una delle principali fonti per lo studio degli strumenti medievali è costituita da:"
      }
     ],
     "opzioni": [
      "le fiabe tramandate oralmente",
      "le miniature contenute nei codici",
      "gli affreschi della Basilica di Assisi",
      "gli arazzi conservati nei vari castelli"
     ],
     "r": [
      {
       "t": "Le miniature! Ad esempio le \"Cantigas de Santa Maria\", una raccolta di canti del XIII sec. voluta da Alfonso X di Castiglia, contiene ben 40 miniature raffiguranti musicisti e strumenti dell'epoca."
      },
      {
       "t": "Se hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Osserva e rispondi: Quale tipico strumento medioevale stanno suonando i musicisti ritratti in questa miniatura?"
      },
      {
       "img": "assets/img/carte/domanda-60-d-1.jpg"
      }
     ],
     "opzioni": [
      "la fidula",
      "la ghironda",
      "il salterio",
      "la zampogna"
     ],
     "r": [
      {
       "t": "La ghironda!"
      },
      {
       "img": "assets/img/carte/domanda-46-r-1.png"
      },
      {
       "t": "Se hai indovinato ottieni 1 \"Punto Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Per suonare l'organo inizialmente erano necessari due musicisti. Uno impegnato alla tastiera mentre il secondo azionava i mantici per spingere l'aria nelle canne e produrre il suono.\nVero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Vero!"
      },
      {
       "img": "assets/img/carte/domanda-61-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 1 \"Punto Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Osserva e rispondi: Quale tipico strumento medioevale stanno suonando i musicisti ritratti in questa miniatura?"
      },
      {
       "img": "assets/img/carte/domanda-62-d-1.jpg"
      }
     ],
     "opzioni": [
      "la tromba dritta",
      "la buccina",
      "la tromba a pistoni",
      "la tromba marina"
     ],
     "r": [
      {
       "t": "La tromba dritta!"
      },
      {
       "img": "assets/img/carte/domanda-62-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 1 \"Punto Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Il musicista che suonava l'organo portativo poteva utilizzare entrambe le mani sulla tastiera.\nVero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Falso!"
      },
      {
       "img": "assets/img/carte/domanda-63-r-1.jpg"
      },
      {
       "t": "Infatti, se suonava da solo, era costretto ad utilizzare solitamente la destra per la tastiera, mentre la sinistra azionava il mantice che portava l'aria alle canne.\nSe hai indovinato, ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Con il passare dei secoli il canto sacro da sillabico diviene \"melismatico\", ovvero quando vi erano più note per una singola sillaba. Ascolta e rispondi: Questo Inno lo definiresti sillabico o melismatico?"
      },
      {
       "video": "IGVQJeWNozE"
      }
     ],
     "r": [
      {
       "t": "Sillabico!"
      },
      {
       "img": "assets/img/carte/domanda-64-r-1.jpg"
      },
      {
       "t": "Ad ogni sillaba corrisponde una nota.\nSe hai indovinato ottieni 3 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Ascolta e rispondi: Questo Inno procede per moto congiunto (le melodie si distaccano di poco) o per moto contrario (prendono direzioni opposte)?"
      },
      {
       "video": "IGVQJeWNozE"
      }
     ],
     "r": [
      {
       "t": "Per moto contrario!"
      },
      {
       "img": "assets/img/carte/domanda-65-r-1.png"
      },
      {
       "t": "Se hai indovinato ottieni 3 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Con il passare dei secoli il canto sacro da sillabico diviene \"melismatico\", ovvero quando vi erano più note per una singola sillaba. Ascolta e rispondi: Questo Inno lo definiresti sillabico o melismatico?"
      },
      {
       "video": "RBWmfhUGHL4"
      }
     ],
     "r": [
      {
       "t": "Melismatico!"
      },
      {
       "img": "assets/img/carte/domanda-66-r-1.jpg"
      },
      {
       "t": "Ad alcune sillabe corrispondono molte note.\nSe hai indovinato ottieni 3 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "I più antichi manoscritti con notazione neumatica provengono dall'abbazia di San Gallo, in Svizzera.\nVero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Vero!"
      },
      {
       "img": "assets/img/carte/domanda-67-r-1.jpg"
      },
      {
       "t": "L'abbazia di San Gallo fu uno tra i più importanti centri di scrittura musicale del X secolo, ed elaborò una tra le scritture neumatiche più complesse ed evolute, prima della riforma di Guido d'Arezzo.\nSe hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Ascolta (dal minuto 1'23'') e rispondi:\nQuesto componimento profano del trovatore Bernart de Ventadorn, lo definiresti sillabico o melismatico (=più note per una singola sillaba)?"
      },
      {
       "video": "jkp2GHBRUiQ",
       "da": 83
      }
     ],
     "r": [
      {
       "t": "Sillabico!"
      },
      {
       "img": "assets/img/carte/domanda-68-r-1.jpg"
      },
      {
       "t": "Ad ogni sillaba corrisponde una nota.\nSe hai indovinato ottieni 3 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Ascolta (dal minuto 1'04'') e rispondi:\nLa prima strofa di questo componimento profano che esalta i piaceri del vino è cantata in modo particolare, perché?"
      },
      {
       "video": "fyD1exfAp3k",
       "da": 64
      }
     ],
     "opzioni": [
      "perché erano ubriachi quando l'hanno composto",
      "per fare il verso ai componimenti sacri",
      "perché doveva essere cantato alla corte di un re, e richiedeva questo stile particolare",
      "per farsi beffe del Papa"
     ],
     "r": [
      {
       "t": "Per fare il verso ai componimenti sacri e al modo di eseguire gli inni gregoriani!"
      },
      {
       "img": "assets/img/carte/domanda-69-r-1.gif"
      },
      {
       "t": "Se hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Leoninus e Perotinus sono anche i primi compositori della storia della musica di cui conosciamo i nomi.\nVero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Vero!"
      },
      {
       "img": "assets/img/carte/domanda-70-r-1.jpg"
      },
      {
       "t": "I due massimi esponenti della Scuola di Notre-Dame sono anche i primi compositori dei quali ci sia pervenuto il nome, tanto era la loro importanza all'epoca.\nSe hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Ascolta e rispondi:"
      },
      {
       "video": "Ei4XsvrbTPM"
      },
      {
       "t": "sull'Inno \"Viderunt Omnes\" le voci si soffermano di più sulla sillaba:"
      }
     ],
     "opzioni": [
      "\"Vi\"",
      "\"de\"",
      "\"runt\"",
      "\"om\""
     ],
     "r": [
      {
       "t": "\"Vi\"! 46 secondi!"
      },
      {
       "img": "assets/img/carte/domanda-71-r-1.jpg"
      },
      {
       "t": "E' un componimento di Leoninus per la Messa di Natale, successivamente ampliato da Perotinus.\nSe hai indovinato, ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Uno tra i giochi più popolari nel medioevo, ovvero gli scacchi, era altamente osteggiato dalla Chiesa.\nVero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Vero!"
      },
      {
       "img": "assets/img/carte/domanda-72-r-1.jpg"
      },
      {
       "t": "Come quasi tutte le forme di divertimento, oltre al fatto che inizialmente prevedeva l'uso dei dadi (quindi del \"caso\") e fosse occasione di scommesse (=gioco d'azzardo), era pesantemente condannato dalla Chiesa.\nSe hai indovinato, ottieni 1 \"Punto Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "L'incoronazione di Carlo Magno è avvenuta nell'800, in un giorno esemplare:"
      }
     ],
     "opzioni": [
      "l'1 gennaio",
      "a Ferragosto",
      "il 25 dicembre",
      "il giorno di Pasqua"
     ],
     "r": [
      {
       "t": "Venne incoronato nella Basilica di san Pietro da Papa Leone III il 25 dicembre!"
      },
      {
       "t": "Se hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Nella storica battaglia di Poitiers (ottobre del 732), gli eserciti arabi sconfissero i franchi guidati da Carlo Martello.\nVero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Falso!"
      },
      {
       "img": "assets/img/carte/domanda-74-r-1.jpg"
      },
      {
       "t": "Furono i franchi a conquistare la vittoria, ponendo per la prima volta un freno all'espansione musulmana verso la Francia.\nSe hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "La \"ballata\" era:"
      }
     ],
     "opzioni": [
      "un brano polifonico a 2 o 3 voci che si rincorrono a canone",
      "un brano polifonico a 2 o 3 voci, esclusivamente danzato",
      "un brano polifonico a 2 o 3 voci, cantato e danzato",
      "un brano polifonico a 2 o 3 voci, esclusivamente cantato"
     ],
     "r": [
      {
       "t": "Un brano polifonico a 2 o 3 voci, cantato e danzato!"
      },
      {
       "img": "assets/img/carte/domanda-75-r-1.gif"
      },
      {
       "t": "Se hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "La \"caccia\" (intesa come forma musicale) era:"
      }
     ],
     "opzioni": [
      "un brano polifonico vivace con più voci che si rincorrono",
      "un brano monodico vivace con più voci che si rincorrono",
      "un brano polifonico a 2 o 3 voci, cantato e danzato",
      "un brano polifonico per accompagnare le battute di caccia"
     ],
     "r": [
      {
       "t": "Un brano polifonico vivace con più voci che si rincorrono! In particolare 2 voci si inseguono, mentre una terza fa da sostegno."
      },
      {
       "img": "assets/img/carte/domanda-76-r-1.gif"
      },
      {
       "t": "Se hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "I primi orologi (meccanici) per una più precisa scansione del tempo comparvero solo nel 1.500.\nVero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Falso!"
      },
      {
       "img": "assets/img/carte/domanda-77-r-1.jpg"
      },
      {
       "t": "I primi orologi meccanici compaiono già attorno al 1200, sui campanili. Quelli con sistemi a contrappesi e campane dal 1300, e i primi esemplari \"mobili\" dal 1500.\nSe hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Il modo di dire \"è un altro paio di maniche\" deriva dal medioevo, in particolare dall'usanza di:"
      }
     ],
     "opzioni": [
      "scambiarsi le maniche tra conoscenti",
      "lavare solo le maniche dei vestiti e staccarle quand'erano sporche",
      "offrire le maniche alle dame per corteggiarle"
     ],
     "r": [
      {
       "t": "Lavare solo le maniche dei vestiti e staccarle quand'erano sporche!"
      },
      {
       "img": "assets/img/carte/domanda-78-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 1 \"Punto Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Sebbene siano molto simili, che differenza c'è tra zampogna e cornamusa, entrambe molto diffuse nel medioevo?"
      }
     ],
     "opzioni": [
      "una è sarda, una scozzese",
      "la cornamusa ha solo una canna melodica, la zampogna ha due canne melodiche",
      "la zampogna ha il sacco fatto di pelle animale, la cornamusa di tessuto",
      "la cornamusa ha le canne fatte con corna animali"
     ],
     "r": [
      {
       "t": "Nella cornamusa è presente una sola canna melodica, da diteggiare con entrambe le mani. Nella zampogna le canne melodiche sono due, una per la mano destra e una per la sinistra!"
      },
      {
       "img": "assets/img/carte/domanda-79-r-1.jpg"
      },
      {
       "t": "Se hai indovinato ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    }
   ]
  },
  {
   "id": "imprevisto",
   "nome": "Carta Imprevisto",
   "colore": "#3f7d3a",
   "simbolo": "assets/img/mazzo-imprevisto.png",
   "carte": [
    {
     "d": [
      {
       "t": "Ti sei addormentato durante la Messa e l'Abate per punizione ti ha fatto saltare il pranzo, ma i tuoi confratelli di nascosto ti han portato qualcosa da mangiare!"
      },
      {
       "img": "assets/img/carte/imprevisto-01-d-1.jpg"
      },
      {
       "t": "Che bella la collaborazione, tutti i giocatori ottengono 1 \"Punto Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Anche se tra i tuoi incarichi come \"cellerario\" del monastero ci sono i cibi, le bevande e la loro conservazione, non serviva che tu assaggiassi tutte le botti di vino per sentire se si stava conservando bene!"
      },
      {
       "img": "assets/img/carte/imprevisto-02-d-1.jpg"
      },
      {
       "t": "Sei stato scoperto e messo in punizione dal priore...salti un turno."
      }
     ]
    },
    {
     "d": [
      {
       "t": "A furia di produrre magnifiche miniature, hai perso la vista..."
      },
      {
       "img": "assets/img/carte/imprevisto-03-d-1.jpg"
      },
      {
       "t": "ma siccome il tuo lavoro è splendido, la tua bravura viene premiata!\nOttieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "img": "assets/img/carte/imprevisto-04-d-1.gif"
      },
      {
       "t": "Le crociate in Terrasanta hanno fornito parecchie reliquie per il monastero. Questo vuol dire molti pellegrini e molte entrate!\nGuadagni 2 \"Punti Avanzamento\"!"
      }
     ]
    },
    {
     "d": [
      {
       "t": "Sfida! Alla domanda proposta dovrete rispondere voi e un avversario a vostra scelta. Chi risponde correttamente ottiene 3 \"Punti Avanzamento\", chi sbaglia ne perderà 1.\nOsserva lo strumento in foto e identificalo."
      },
      {
       "img": "assets/img/carte/imprevisto-05-d-1.jpg"
      },
      {
       "t": "Si tratta:"
      }
     ],
     "opzioni": [
      "della Ribeca",
      "del Saltèrio",
      "della Viella",
      "della Cetra"
     ],
     "r": [
      {
       "t": "E' il Saltèrio."
      },
      {
       "img": "assets/img/carte/imprevisto-05-r-1.jpg"
      },
      {
       "t": "Uno strumento a corde suonato con dita o plettro."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Sfida! Alla domanda proposta dovrete rispondere voi e un avversario a vostra scelta. Chi risponde correttamente ottiene 3 \"Punti Avanzamento\", chi sbaglia ne perderà 1.\nLa \"bombarda\" è anche un tipico strumento medievale. Vero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Vero!"
      },
      {
       "img": "assets/img/carte/imprevisto-06-r-1.jpg"
      },
      {
       "t": "Strumento a fiato ad ancia doppia!"
      }
     ]
    },
    {
     "d": [
      {
       "t": "Sfida! Alla domanda proposta dovrete rispondere voi e un avversario a vostra scelta. Chi risponde correttamente ottiene 3 \"Punti Avanzamento\", chi sbaglia ne perderà 1.\nL'Olifante è uno strumento medievale. Vero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Vero!"
      },
      {
       "img": "assets/img/carte/imprevisto-07-r-1.jpg"
      },
      {
       "t": "Si tratta di un corno da caccia ricavato da una zanna di elefante."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Sfida! Alla domanda proposta risponderanno tutti i giocatori. Chi risponde correttamente ottiene 2 \"Punti Avanzamento\", chi sbaglia ne perderà 1.\nL'accompagnamento strumentale del brano è realizzato:"
      },
      {
       "video": "SilpVU_5M1I"
      }
     ],
     "opzioni": [
      "solo da strumenti ad arco e percussione",
      "solo da strumenti a fiato e percussione",
      "da tutte le famiglie di strumenti",
      "da tutte le famiglie di strumenti tranne le tastiere"
     ],
     "r": [
      {
       "img": "assets/img/carte/imprevisto-08-r-1.jpg"
      },
      {
       "t": "Sono presenti tutte le famiglie degli strumenti ad eccezione delle tastiere!"
      }
     ]
    },
    {
     "d": [
      {
       "t": "Hai il privilegio di incontrare Hildegard von Bingen!"
      },
      {
       "img": "assets/img/carte/imprevisto-09-d-1.jpg"
      },
      {
       "t": "Era una badessa, filosofa, scrittrice, musicista e compositrice. La prima protagonista femminile della storia della musica!\nQuesto incontro ti fa elevare culturalmente, per cui puoi avanzare di una casella."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Sfida! Alla domanda proposta risponderanno tutti i giocatori. Chi risponde correttamente ottiene 3 \"Punti Avanzamento\", chi sbaglia ne perderà 1.\nLa tradizione del bouquet da sposa in Europa si diffonde nel medioevo, anche e soprattutto:"
      }
     ],
     "opzioni": [
      "come simbolo di unione degli sposi",
      "per diffondere ed incoraggiare la coltivazione dei fiori",
      "per mascherare i cattivi odori",
      "per rendere più colorate le monotone celebrazioni"
     ],
     "r": [
      {
       "t": "Per mascherare i cattivi odori!"
      },
      {
       "img": "assets/img/carte/imprevisto-10-r-1.jpg"
      },
      {
       "t": "I medici e la Chiesa proibivano i bagni, credevano fosse un modo per contrarre infezioni. Era consentito lavarsi solo una volta, in maggio. Per cui i matrimoni si svolgevano quasi sempre in giugno, dopo il periodo della \"balneazione\", ed il bouquet aiutava a stemperare i cattivi odori."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Sfida! Alla domanda proposta risponderanno tutti i giocatori. Chi risponde correttamente ottiene 2 \"Punti Avanzamento\", chi sbaglia ne perderà 1.\nNel medioevo erano soliti processare anche gli animali.\nVero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Vero!"
      },
      {
       "t": "Era del tutto normale processare (e il più delle volte condannare) anche poveri maiali, cavalli e tori che, secondo il punto di vista umano, si erano macchiati di colpe gravi. Dai semplici danni alle proprietà agli omicidi. Nonostante la cosa possa apparire balorda, processi di questo tipo seguivano protocolli molto precisi sia dal punto di vista giuridico che da quello pratico. Doveva passare l'idea che nessuno sfuggisse alla giustizia, che era infallibile."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Sfida! Alla domanda proposta dovrete rispondere voi e un avversario a vostra scelta. Chi risponde correttamente ottiene 2 \"Punti Avanzamento\", chi sbaglia ne perderà 1.\nLa tipica insegna da barbiere, il palo con strisce bianche e rosse, nasce nel medioevo.\nVero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Vero!"
      },
      {
       "img": "assets/img/carte/imprevisto-12-r-1.jpg"
      },
      {
       "t": "Solitamente un barbiere offriva diversi servizi, non solo di taglio capelli e barba ma anche di dentistica e altro.\nDi conseguenza il rosso del palo indicava il sangue, le strisce bianche le bende."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Sfida! Alla domanda proposta risponderanno tutti i giocatori. Chi risponde correttamente ottiene 2 \"Punti Avanzamento\", chi sbaglia ne perderà 1.\nLa scansione delle ore nei monasteri era regolata dalle preghiere, che dividevano la giornata in:"
      }
     ],
     "opzioni": [
      "5 \"ore\"",
      "24 \"ore\"",
      "12 \"ore\"",
      "7 \"ore\""
     ],
     "r": [
      {
       "t": "7!"
      },
      {
       "img": "assets/img/carte/imprevisto-13-r-1.jpg"
      },
      {
       "t": "Mattutino (verso le 3 di notte), Lodi (all'alba), \"hora tertia\" (verso le 9), \"hora sexta\" (verso mezzogiorno), \"hora nona\" (verso le 15.00), i Vespri (verso le 18.00), la Compìeta (al tramonto)."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Hai trovato per terra alcuni bottoni!"
      },
      {
       "img": "assets/img/carte/imprevisto-14-d-1.jpg"
      },
      {
       "t": "Sembrano poca cosa ora, ma all'epoca erano indice di ricchezza, per cui puoi rivenderli e guadagnare 1 \"Punto Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Sfida! Alla domanda proposta dovrete rispondere voi e un avversario a vostra scelta. Chi risponde correttamente ottiene 3 \"Punti Avanzamento\", chi sbaglia ne perderà 1.\nLa forchetta in Europa si diffonde solo dal 1000 in poi, ed era vista come un peccato dalla Chiesa. Vero o Falso?"
      }
     ],
     "r": [
      {
       "t": "Vero!"
      },
      {
       "t": "Fu osteggiata in tutti i modi dalla Chiesa e da molti nobili (perfino il Re Sole si rifiutò di servirsene fino a quando non si trasferì a Versailles nel 1684). Solo dal 1700 le autorità ecclesiastiche superarono le superstizioni e non ne contrastarono l'uso (che però rimase proibito nei conventi)."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Sfida! Alla domanda proposta dovrete rispondere voi e un avversario a vostra scelta. Chi risponde correttamente ottiene 3 \"Punti Avanzamento\", chi sbaglia ne perderà 1.\nAscolta e rispondi: Che strumento è suonato dalla musicista seduta in parte al cantante?"
      },
      {
       "video": "tJS-HZWB3wE"
      }
     ],
     "opzioni": [
      "Ribeca",
      "Viola da gamba",
      "Viella",
      "Viola"
     ],
     "r": [
      {
       "t": "Viella!"
      },
      {
       "img": "assets/img/carte/imprevisto-16-r-1.jpg"
      }
     ]
    },
    {
     "d": [
      {
       "t": "Hai ottenuto un lasciapassare da Carlo Martello in persona!"
      },
      {
       "img": "assets/img/carte/imprevisto-17-d-1.jpg"
      },
      {
       "t": "Puoi usarlo una sola volta per evitare di saltare un turno."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Hai ottenuto un lasciapassare da re Arnolfo di Carinzia!"
      },
      {
       "img": "assets/img/carte/imprevisto-18-d-1.jpg"
      },
      {
       "t": "Puoi usarlo una sola volta per evitare di saltare un turno."
      }
     ]
    },
    {
     "d": [
      {
       "t": "L'abate Rodolfo di Guttingen dell'abbazia di San Gallo è appena tornato da un viaggio a Roma, e ti ha portato in dono una grossa raccolta di manoscritti da copiare."
      },
      {
       "img": "assets/img/carte/imprevisto-19-d-1.jpg"
      },
      {
       "t": "Purtroppo questo \"dono\" ti porterà via molto tempo, e devi saltare un turno."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Dall'abbazia di Montecassino percorri a piedi 239km solo per portare un manoscritto all'abate dell'abbazia di Santa Maria della Mattina in Calabria."
      },
      {
       "img": "assets/img/carte/imprevisto-20-d-1.jpg"
      },
      {
       "t": "Come premio, ottieni 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "img": "assets/img/carte/imprevisto-21-d-1.jpg"
      },
      {
       "t": "Un gruppetto di medici della Peste Nera insiste per disinfettare la tua casella.\nA causa delle operazioni di disinfezione, devi saltare un turno."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Sei tra i pochi fortunati che scamparono alla Peste Nera (1346-1353).\nPer ringraziare ti rechi in pellegrinaggio a Santiago de Compostela"
      },
      {
       "img": "assets/img/carte/imprevisto-22-d-1.jpg"
      },
      {
       "t": "e come offerta cedi un \"Punto Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Sfida! Alla domanda proposta dovrete rispondere voi e un avversario a vostra scelta. Chi risponde correttamente ottiene 2 \"Punti Avanzamento\", chi sbaglia ne perderà 1.\nCos'era il \"barbacane\":"
      }
     ],
     "opzioni": [
      "una razza di cani ora scomparsi, con folta peluria sul muso",
      "una macchina da assedio",
      "una struttura di rinforzo a protezione della porta nelle mura",
      "uno dei gradi militari delle guardie del castello"
     ],
     "r": [
      {
       "t": "Una struttura di rinforzo a protezione della porta nelle mura!"
      },
      {
       "img": "assets/img/carte/imprevisto-23-r-1.jpg"
      }
     ]
    },
    {
     "d": [
      {
       "t": "Sfida! Alla domanda proposta dovrete rispondere voi e un avversario a vostra scelta. Chi risponde correttamente ottiene 2 \"Punti Avanzamento\", chi sbaglia ne perderà 1.\nCos'era la \"postièrla\":"
      }
     ],
     "opzioni": [
      "un recipiente per l'olio",
      "una porticina nascosta per l'accesso ai camminamenti",
      "la guardiola all'ingresso delle mura",
      "la finestra più grande da dove si affacciava il Signore del castello"
     ],
     "r": [
      {
       "t": "Una porticina nascosta per l'accesso ai camminamenti!"
      },
      {
       "img": "assets/img/carte/imprevisto-24-r-1.jpg"
      }
     ]
    },
    {
     "d": [
      {
       "t": "Sfida! Alla domanda proposta dovrete rispondere voi e un avversario a vostra scelta. Chi risponde correttamente ottiene 2 \"Punti Avanzamento\", chi sbaglia ne perderà 1.\nCos'era la \"bertesca\":"
      }
     ],
     "opzioni": [
      "struttura di legno sulle mura per poter battere gli assalitori stando coperti",
      "un recipiente",
      "passerella di legno montata internamente alle mura",
      "copertura a punta della torre più alta"
     ],
     "r": [
      {
       "t": "Una struttura di legno sulle mura per poter battere gli assalitori stando coperti!"
      },
      {
       "img": "assets/img/carte/imprevisto-25-r-1.jpg"
      }
     ]
    },
    {
     "d": [
      {
       "t": "Sfida! Alla domanda proposta dovrete rispondere voi e un avversario a vostra scelta. Chi risponde correttamente ottiene 2 \"Punti Avanzamento\", chi sbaglia ne perderà 1.\nCos'era il \"beccatello\":"
      }
     ],
     "opzioni": [
      "un recipiente",
      "un tipo di merlo che decorava le mura",
      "una feritoia nel muro per bersagliare gli assedianti",
      "una struttura per sostenere i capi delle travi fissate nel muro"
     ],
     "r": [
      {
       "t": "Una struttura per sostenere i capi delle travi fissate nel muro!"
      },
      {
       "img": "assets/img/carte/imprevisto-26-r-1.jpg"
      }
     ]
    },
    {
     "d": [
      {
       "t": "Sfida! Alla domanda proposta risponderanno tutti i giocatori. Chi risponde correttamente ottiene 2 \"Punti Avanzamento\", chi sbaglia ne perderà 1.\nIl trabucco, la più grande macchina d'assedio medioevale, poteva lanciare sfere da che peso, e quanto distante?:"
      },
      {
       "img": "assets/img/carte/imprevisto-27-d-1.jpg"
      }
     ],
     "opzioni": [
      "80 kg, a 100 metri",
      "110 kg, a 200 metri",
      "150 kg, a 450 metri",
      "100 kg, a 100 metri"
     ],
     "r": [
      {
       "t": "Proietti fino a 150 kg, ad un massimo di 450 metri!"
      },
      {
       "video": "cs8gamnMIS0"
      },
      {
       "t": "Richiedeva dai 40 ai 60 serventi, scagliava 1 o 2 colpi all'ora, e il proietto viaggiava con una velocità iniziale di 220 km/h."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Sfida! Alla domanda proposta risponderanno tutti i giocatori. Chi risponde correttamente ottiene 2 \"Punti Avanzamento\", chi sbaglia ne perderà 1.\nLa carica medievale di \"Camerlengo\" identificava chi era addetto:"
      }
     ],
     "opzioni": [
      "ad amministrare i beni economici di un re/una città, ecc..",
      "a rifare il letto del sovrano",
      "a fare da interprete con gli ambasciatori stranieri",
      "alle scorte di cibo del castello"
     ],
     "r": [
      {
       "t": "Ad amministrare i beni economici di un re/una città, ecc..!"
      },
      {
       "img": "assets/img/carte/imprevisto-28-r-1.jpg"
      }
     ]
    },
    {
     "d": [
      {
       "t": "Sfida! Alla domanda proposta dovrete rispondere voi e un avversario a vostra scelta. Chi risponde correttamente ottiene 2 \"Punti Avanzamento\", chi sbaglia ne perderà 1.\nNel monastero, chi era nominato \"ciambellano\" si occupava di:"
      }
     ],
     "opzioni": [
      "procurare il cibo per il monastero",
      "preparare la colazione ai confratelli",
      "sovrintendere al guardaroba dei confratelli",
      "accogliere ed educare i vari novizi"
     ],
     "r": [
      {
       "t": "Sovrintendere al guardaroba dei confratelli!"
      },
      {
       "img": "assets/img/carte/imprevisto-29-r-1.jpg"
      },
      {
       "t": "Doveva anche provvedere al rammendo degli indumenti rovinati."
      }
     ]
    },
    {
     "d": [
      {
       "t": "L'abate sta cercando un volontario per pulire i bagni del monastero...meglio scappare!"
      },
      {
       "img": "assets/img/carte/imprevisto-30-d-1.gif"
      },
      {
       "t": "Torna indietro di una casella."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Ora hai un lasciapassare concesso da Papa Bonifacio VIII, valido una sola volta che ti evita la prigione o di retrocedere di casella."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Hai litigato con l'abate,"
      },
      {
       "img": "assets/img/carte/imprevisto-32-d-1.jpg"
      },
      {
       "t": "ma siccome nel monastero non vige la democrazia e comanda lui, al prossimo tiro di dadi sottrai \"1\" al risultato."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Nel monastero oltre al canto gregoriano hai studiato teologia, latino, geografia e matematica."
      },
      {
       "img": "assets/img/carte/imprevisto-33-d-1.png"
      },
      {
       "t": "Tanto impegno va premiato, meriti 2 \"Punti Avanzamento\"."
      }
     ]
    },
    {
     "d": [
      {
       "t": "Hai rovesciato una botte del miglior vino dell'abate, ma i tuoi confratelli ti hanno coperto dando la colpa ad un capretto.\nChe bello collaborare, tutti i giocatori ricevono un \"Punto Avanzamento\"."
      },
      {
       "img": "assets/img/carte/imprevisto-01-d-1.jpg"
      }
     ]
    }
   ]
  }
 ]
};
