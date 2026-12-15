// Lista di 20 parole chiave sugli angoli per il gioco del Taboo in classe
const paroleTaboo = [
  {
    parola: "Angolo",
    emoji: "📐",
    definizione: "Parte di piano compresa tra due semirette che hanno la stessa origine.",
    vietate: ["Semirette", "Vertice", "Lati"]
  },
  {
    parola: "Vertice",
    emoji: "📍",
    definizione: "Il punto in comune da cui partono i due lati di un angolo.",
    vietate: ["Punto", "Origine", "Incontro"]
  },
  {
    parola: "Lati",
    emoji: "📏",
    definizione: "Le due semirette che delimitano un angolo.",
    vietate: ["Semirette", "Linee", "Bordi"]
  },
  {
    parola: "Goniometro",
    emoji: "🧭",
    definizione: "Strumento a forma di semicerchio o cerchio usato per misurare l'ampiezza degli angoli.",
    vietate: ["Misurare", "Gradi", "Strumento"]
  },
  {
    parola: "Grado",
    emoji: "🌡️",
    definizione: "L'unità di misura principale usata per indicare quanto è ampio un angolo.",
    vietate: ["Misura", "Cerchietto", "Numero"]
  },
  {
    parola: "Angolo retto",
    emoji: "🔲",
    definizione: "Angolo che misura esattamente 90 gradi, formato da due rette perpendicolari.",
    vietate: ["Novanta", "Perpendicolare", "Squadra"]
  },
  {
    parola: "Angolo acuto",
    emoji: "🍕",
    definizione: "Angolo con un'ampiezza minore di 90 gradi.",
    vietate: ["Minore", "Stretto", "Novanta"]
  },
  {
    parola: "Angolo ottuso",
    emoji: "🛋️",
    definizione: "Angolo più ampio di un angolo retto ma minore di un angolo piatto.",
    vietate: ["Maggiore", "Largo", "Novanta"]
  },
  {
    parola: "Angolo piatto",
    emoji: "➖",
    definizione: "Angolo che misura 180 gradi i cui lati sono semirette opposte.",
    vietate: ["Centottanta", "Linea", "Dritto"]
  },
  {
    parola: "Angolo giro",
    emoji: "🔄",
    definizione: "Angolo che misura 360 gradi e corrisponde a una rotazione completa.",
    vietate: ["Trecentosessanta", "Cerchio", "Completo"]
  },
  {
    parola: "Angolo nullo",
    emoji: "0️⃣",
    definizione: "Angolo che misura 0 gradi perché i suoi due lati sono sovrapposti.",
    vietate: ["Zero", "Sovrapposti", "Vuoto"]
  },
  {
    parola: "Bisettrice",
    emoji: "✂️",
    definizione: "Semiretta che parte dal vertice e divide l'angolo in due parti uguali.",
    vietate: ["Metà", "Dividere", "Uguali"]
  },
  {
    parola: "Complementari",
    emoji: "🧩",
    definizione: "Due angoli che sommati insieme formano un angolo retto.",
    vietate: ["Somma", "Novanta", "Retto"]
  },
  {
    parola: "Supplementari",
    emoji: "🤝",
    definizione: "Due angoli la cui somma è pari a un angolo piatto.",
    vietate: ["Somma", "Centottanta", "Piatto"]
  },
  {
    parola: "Esplementari",
    emoji: "⭕",
    definizione: "Due angoli che sommati formano un angolo giro.",
    vietate: ["Somma", "Trecentosessanta", "Giro"]
  },
  {
    parola: "Consecutivi",
    emoji: "🔗",
    definizione: "Due angoli che hanno in comune il vertice e un lato.",
    vietate: ["Vicini", "Lato", "Comune"]
  },
  {
    parola: "Adiacenti",
    emoji: "🛣️",
    definizione: "Due angoli consecutivi i cui lati non comuni appartengono alla stessa retta.",
    vietate: ["Consecutivi", "Retta", "Centottanta"]
  },
  {
    parola: "Opposti al vertice",
    emoji: "❎",
    definizione: "Due angoli in cui i lati dell'uno sono i prolungamenti dei lati dell'altro.",
    vietate: ["Forbici", "Uguali", "Prolungamento"]
  },
  {
    parola: "Ampiezza",
    emoji: "👐",
    definizione: "La grandezza di un angolo, cioè quanto sono distanti tra loro i suoi due lati.",
    vietate: ["Apertura", "Misura", "Grandezza"]
  },
  {
    parola: "Rette perpendicolari",
    emoji: "➕",
    definizione: "Due rette che si incontrano formando quattro angoli retti.",
    vietate: ["Incrocio", "Novanta", "Retti"]
  }
];

// Lista di azioni da mimare durante il gioco Party games
const azioniAngoli = [
  "Disegnare un angolo retto",
  "Misurare un angolo con il goniometro",
  "Aprire le forbici",
  "Fare un angolo acuto con le braccia",
  "Fare un angolo ottuso con le braccia",
  "Girare a 180 gradi",
  "Fare un giro completo",
  "Indicare il vertice di un angolo",
  "Disegnare una bisettrice",
  "Raddrizzare un angolo",
  "Aprire una porta",
  "Unire due angoli adiacenti",
  "Mostrare due rette perpendicolari",
  "Dividere un angolo in due parti uguali",
  "Disegnare due angoli opposti al vertice"
];

// Messaggio in console per confermare il caricamento del file
console.log("Caricate " + paroleTaboo.length + " parole per il gioco del Taboo e " + azioniAngoli.length + " azioni per il mimo!");
