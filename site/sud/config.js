/* =====================================================================
   CONFIGURAZIONE DEL MENU — versione "Sud" (trattoria rustica)
   Questo è l'unico file da modificare per adattare il menu a un locale.
   Dopo una modifica: salva e ricarica index.html nel browser.
   Regole: lascia virgole e apici come sono; i testi vanno tra 'apici'.
   ===================================================================== */
window.MENU = {

  /* ---------- Locale ---------- */
  nome: 'Trattoria da Zì Nicola',          // testata e titolo della scheda del browser
  nomeCopertina: 'TRATTORIA<br>DA ZÌ NICOLA', // copertina e pagina di apertura (<br> = a capo)
  sottotitolo: 'Cucina del Sud',

  /* ---------- Immagini (metti i file nella cartella assets/) ---------- */
  copertina: 'assets/copertina.webp',        // foto a tutto schermo all'apertura sui telefoni (verticale)
  copertinaLarga: 'assets/sala.webp',        // stessa cosa sui schermi orizzontali: computer, tablet sdraiati
  sfondo: 'assets/sala-piccola.webp',        // resta sfocato dietro le pagine dei piatti
  logo: '',                                  // es. assets/logo.png. PNG trasparente. Vuoto = ramo d'ulivo disegnato
  logoInTestata: false,                      // true = in alto mostra il logo al posto del nome

  /* ---------- Colori (codici esadecimali, es. '#d0854f') ---------- */
  colori: {
    sfondo:        '#140c08',  // fondo generale
    paginaCentro:  '#43281a',  // pagina del piatto, al centro (terracotta scura)
    paginaBordo:   '#1c110a',  // pagina del piatto, ai bordi
    accento:       '#d0854f',  // terracotta: pulsanti, puntini, linee, prezzo
    accentoChiaro: '#f2c29a',  // riflesso chiaro del titolo e dei pulsanti
    accentoScuro:  '#8c4a22',  // ombra del titolo e dei pulsanti
    testo:         '#f7ecda',  // titoli dei piatti (crema)
    testoSoft:     '#d1b59b'   // descrizioni e allergeni
  },

  /* ---------- Caratteri (Google Fonts) ---------- */
  font: {
    titoli: 'Marcellus',   // maiuscole alla romana, come sulle insegne vecchie
    testo:  'Lora',        // caratteri con le grazie, da libro di cucina
    // indirizzo da fonts.google.com con entrambi i caratteri
    url: 'https://fonts.googleapis.com/css2?family=Marcellus&family=Lora:ital,wght@0,400;0,600;0,700;1,400;1,500&display=swap'
  },

  /* ---------- Testi ---------- */
  testi: {
    slogan:       'Benvenuti a tavola',
    invito:       'Scorri o tocca avanti: ogni pagina porta in tavola un piatto.',
    apri:         'Apri il menu',
    titoloLista:  'Il menu completo',
    notaLista:    'La cucina di una volta, piatto per piatto. Piatti e prezzi di esempio.',
    valuta:       '€'
  },

  /* ---------- Piatti (quanti vuoi, nell'ordine in cui si sfogliano) ----------
     foto:    PNG o WebP con SFONDO TRASPARENTE, quadrata, almeno 900x900, piatto visto dall'alto/di tre quarti
     effetto: 'vapore' (piatti caldi), 'zucchero' (zucchero a velo), 'cacao' oppure '' (nessuno) */
  piatti: [
    { categoria: 'Antipasti', nome: 'Burrata con pomodorini',
      descrizione: 'Burrata freschissima, pomodori, basilico e olio extravergine d’oliva.',
      prezzo: 9,  allergeni: 'Latte', foto: 'assets/1-burrata.webp', effetto: '' },

    { categoria: 'Primi',   nome: 'Orecchiette con salsiccia e cime di rapa',
      descrizione: 'Orecchiette fatte a mano, salsiccia e cime di rapa, con pecorino grattugiato.',
      prezzo: 12, allergeni: 'Glutine · latte', foto: 'assets/2-orecchiette.webp', effetto: 'vapore' },

    { categoria: 'Primi',   nome: 'Linguine alle vongole',
      descrizione: 'Vongole fresche, aglio, prezzemolo, vino bianco e un pizzico di peperoncino.',
      prezzo: 14, allergeni: 'Glutine · molluschi', foto: 'assets/3-linguine-vongole.webp', effetto: 'vapore' },

    { categoria: 'Secondi', nome: 'Parmigiana di melanzane',
      descrizione: 'Melanzane fritte, pomodoro, fiordilatte e basilico, cotte lentamente al forno.',
      prezzo: 10, allergeni: 'Glutine · latte', foto: 'assets/4-parmigiana.webp', effetto: 'vapore' },

    { categoria: 'Secondi', nome: 'Polpette al sugo',
      descrizione: 'Carne tritata, pane e pecorino, cotte per ore nel sugo di pomodoro, come dalla nonna.',
      prezzo: 11, allergeni: 'Glutine · latte · uova', foto: 'assets/5-polpette.webp', effetto: 'vapore' },

    { categoria: 'Pizze',   nome: 'Margherita',
      descrizione: 'Impasto a lunga lievitazione, pomodoro San Marzano DOP, fiordilatte e basilico.',
      prezzo: 8,  allergeni: 'Glutine · latte', foto: 'assets/6-margherita.webp', effetto: 'vapore' },

    { categoria: 'Dolci',   nome: 'Cannoli siciliani',
      descrizione: 'Scorza fritta, ricotta dolce e canditi, con zucchero a velo.',
      prezzo: 6,  allergeni: 'Glutine · latte', foto: 'assets/7-cannoli.webp', effetto: 'zucchero' }
  ]
};
