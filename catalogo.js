/* ============================================================
   CATALOGO SOLEO — unica fonte di verità (ex Ciabatte Pazze, dal 02/12/2026)
   Lo usa il SERVER (api/create-payment-intent.js) per calcolare quanto paga
   davvero il cliente, e il SITO per mostrare i prezzi.
   Prezzi in CENTESIMI di euro (6990 = 69,90 €). Niente prezzi barrati (Omnibus).

   Per cambiare un prezzo: modifica qui, poi `node strumenti/genera-pagine.js`
   per rigenerare le pagine. Fatto.
   ============================================================ */
(function (root) {

const TAGLIE = [{ id: 'taglia', nome: 'Taglia', predef: '39-40', valori: ['35-36','37-38','39-40','41-42','43-44','45-46'].map(t => ({ id: t, nome: t })) }];

const CATALOGO = {

  valuta_iso: 'eur',
  email: 'info@soleostore.eu',

  // sconto bundle su tutto il carrello in base a QUANTI pezzi ci sono
  // (anche prodotti diversi). La chiave più alta vale "o più".
  sconti: { 2: 10, 3: 15 },        // 2 pezzi -10%, 3 o più -15%
  maxPezzi: 10,                     // massimo pezzi per ordine

  ordine: ['massaggiatore', 'calde', 'caviglie', 'piede'],

  prodotti: {

    massaggiatore: {
      nome: 'Massaggiatore Piedi Riscaldato',
      breve: 'Massaggiatore piedi',
      pagina: 'massaggiatore-piedi.html',
      prezzo: 9990,                   // paio (2 pezzi); il singolo costa 40 € in meno
      emoji: '🦶',
      accento: '#c8623a',
      unita: ['confezione', 'confezioni'],
      prezzoNota: 'il paio',
      sotto: ['Per te', 'Una per te, una da regalare', 'Per tutta la famiglia'],
      foto: [1, 2, 3, 4, 5].map(n => 'img/mass-' + n + '.jpg'),
      opzioni: [{ id: 'formato', nome: 'Formato', predef: 'paio', valori: [
        { id: 'paio', nome: 'Paio', sub: '2 massaggiatori' },
        { id: 'singolo', nome: 'Singolo', sub: '1 massaggiatore · -40 €', piu: -4000 }
      ] }]
    },

    calde: {
      nome: 'Ciabatte Riscaldate',
      breve: 'Ciabatte riscaldate',
      pagina: 'ciabatte-riscaldate.html',
      prezzo: 3990,
      emoji: '🔥',
      accento: '#c8623a',
      unita: ['paio', 'paia'],
      sotto: ['Per te', 'Uno per te, uno da regalare', 'Per tutta la famiglia'],
      foto: [1, 2, 3].map(n => 'img/calde-' + n + '.jpg'),
      opzioni: TAGLIE
    },

    caviglie: {
      nome: 'Massaggiatore Riscaldato per Caviglie',
      breve: 'Massaggiatore caviglie (paio)',
      pagina: 'massaggiatore-caviglie.html',
      prezzo: 6990,
      emoji: '🦶',
      accento: '#c8623a',
      unita: ['paio', 'paia'],
      sotto: ['Per te · uno per caviglia', 'Uno per te, uno da regalare', 'Per tutto il reparto'],
      foto: [1, 2, 3, 4, 5, 6, 7].map(n => 'img/ankle-' + n + '.jpg'),
      opzioni: []                     // taglia unica, cinturino regolabile
    },

    piede: {
      nome: 'Ciabatte a Forma di Piede',
      breve: 'Ciabatte a piede',
      pagina: 'ciabatte-a-piede.html',
      prezzo: 2990,
      emoji: '😂',
      accento: '#c8623a',
      unita: ['paio', 'paia'],
      sotto: ['Per te', 'Una per te, una per lo scherzo', 'Per tutta la famiglia'],
      foto: [1, 2].map(n => 'img/piede-' + n + '.jpg'),
      opzioni: TAGLIE
    }
  }
};

/* ---------- shared helpers (same for site and server) ---------- */

CATALOGO.fmt = c => (c / 100).toFixed(2).replace('.', ',') + ' €';

// discount percentage for N items
CATALOGO.scontoPer = function (n) {
  let pct = 0;
  Object.keys(CATALOGO.sconti).map(Number).sort((a, b) => a - b)
    .forEach(k => { if (n >= k) pct = CATALOGO.sconti[k]; });
  return pct;
};

// checks an item {p, ...options} and returns its price and description.
// Returns null if anything is wrong (unknown product or option).
// prodotti in vendita (esclusi quelli con nascosto: true)
CATALOGO.visibili = CATALOGO.ordine.filter(id => !CATALOGO.prodotti[id].nascosto);

CATALOGO.valuta = function (art) {
  const prod = art && CATALOGO.prodotti[art.p];
  if (!prod || prod.nascosto) return null;   // prodotto nascosto = non ordinabile
  let prezzo = prod.prezzo;
  const parti = [];
  const scelte = {};
  for (const o of prod.opzioni) {
    const v = o.valori.find(x => x.id === String(art[o.id] == null ? o.predef : art[o.id]));
    if (!v) return null;
    scelte[o.id] = v.id;
    prezzo += v.piu || 0;
    parti.push(o.nome.toLowerCase() + ' ' + v.nome);
  }
  return { p: art.p, scelte, prezzo, nome: prod.nome, breve: prod.breve,
           dettagli: parti.length ? parti.join(', ') : '1 ' + prod.unita[0] + ' · taglia unica' };
};

// cart total: [{p, ...options}, ...]
CATALOGO.totale = function (articoli) {
  const righe = articoli.map(CATALOGO.valuta);
  if (righe.some(r => !r)) return null;
  const pieno = righe.reduce((s, r) => s + r.prezzo, 0);
  const pct = CATALOGO.scontoPer(righe.length);
  const importo = Math.round(pieno * (100 - pct) / 100);
  // prezzo di confronto (barrato): somma dei prezzoPrima, se più alti del prezzo
  const confronto = righe.reduce((t, r) => { const pr = CATALOGO.prodotti[r.p]; return t + r.prezzo + (pr.prezzoPrima > pr.prezzo ? pr.prezzoPrima - pr.prezzo : 0); }, 0);
  return { righe, pieno, pct, importo, sconto: pieno - importo, confronto };
};

if (typeof module !== 'undefined' && module.exports) module.exports = CATALOGO;
else root.CATALOGO = CATALOGO;

})(typeof window !== 'undefined' ? window : this);
