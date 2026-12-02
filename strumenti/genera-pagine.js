#!/usr/bin/env node
/* Genera la homepage (index.html) e le pagine prodotto da
   catalogo.js (prezzi, foto) + i testi qui sotto (in italiano, mercato Italia).
   Usage:  node strumenti/genera-pagine.js
   Output is real static HTML: right title, description and social
   preview for every product (WhatsApp, Instagram, Facebook…). */

const fs = require('fs');
const path = require('path');
const C = require('../catalogo.js');

const RADICE = path.join(__dirname, '..');
const SITO = 'https://soleostore.eu';
const fmt = C.fmt;
const barr = p => p.prezzoPrima > p.prezzo ? `<s class="barrato">${fmt(p.prezzoPrima)}</s>` : '';
// testi cambiati dalla dashboard Centrale (sovrascrivono quelli qui sotto)
const MOD = (() => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'testi-modificati.json'), 'utf8')); } catch (e) { return {}; } })();
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]));

const S2 = C.sconti[2], S3 = C.sconti[3];

/* ============================================================
   TESTI DELLE PAGINE (tono Soleo: caldo, semplice, un filo ironico)
   Niente claim medici: solo comfort e relax.
   ============================================================ */
const NO_MEDICO = "No. È un prodotto per il comfort e il relax, non una cura per nessuna patologia. Se sei in gravidanza, hai il diabete, problemi di circolazione, un pacemaker o qualsiasi condizione medica, chiedi al tuo medico prima di usarlo. Non usarlo su pelle lesa o irritata e non addormentarti con il calore acceso.";
const T = {

  massaggiatore: {
    titolo: 'Massaggiatore Piedi Riscaldato — Soleo',
    meta: 'Il massaggiatore per piedi a forma di ciabatta: calore fino a 45°, compressione ad aria e vibrazione. Il regalo per mamma, nonna o papà. Spedizione gratuita in tutta Italia.',
    badge: 'IL REGALO DI NATALE CHE USANO DAVVERO 🎁',
    sub: "Infili i piedi, scegli il programma e ti rilassi sul divano. Calore fino a 45°, compressione ad aria su caviglia, collo e pianta del piede, vibrazione su tutto il piede: tre modalità e tre livelli di intensità, con i comandi a portata di dito.",
    chips: ['🔥 Calore fino a 45°', '💨 Compressione ad aria', '〰️ Vibrazione', '⚙️ 3 modalità · 3 intensità'],
    blocchi: [
      ['img/mass-1.jpg', '', 'Il momento più bello della giornata',
       "Dopo una giornata in piedi, la sera ha un nuovo rituale: divano, coperta e piedi al caldo. È il regalo che non finisce in un cassetto, perché viene usato ogni sera."],
      ['img/mass-2.jpg', '', 'Tutto con un dito',
       "I pulsanti sono sopra il piede: accendi, scegli la modalità e l'intensità senza piegarti. Il calore si regola da solo fino a 45°."],
      ['img/mass-3.jpg', '', 'Avvolge tutto il piede',
       "Le camere d'aria stringono dolcemente caviglia, collo e pianta del piede, mentre la vibrazione lavora su tutta la suola. Tu devi solo rilassarti."],
      ['img/mass-5.jpg', '', 'Pronto da mettere sotto l\'albero',
       "Arriva nella sua scatola, pronto da regalare. Al checkout puoi inserire direttamente l'indirizzo di chi lo riceve."]
    ],
    faq: [
      ['Che differenza c\'è tra Paio e Singolo?', 'Il Paio contiene 2 massaggiatori, uno per piede. Il Singolo contiene 1 massaggiatore.'],
      ['Va bene per il mio piede?', 'Si adatta alla maggior parte dei piedi adulti. Se hai un piede molto grande (oltre il 45) scrivici prima di ordinare.'],
      ['È un dispositivo medico?', NO_MEDICO],
      ['Per quanto tempo lo uso?', "Una sessione da 15 minuti è perfetta. Fai una pausa tra una sessione e l'altra e segui sempre le istruzioni nella confezione."]
    ]
  },

  calde: {
    titolo: 'Ciabatte Riscaldate — Soleo',
    meta: 'Ciabatte riscaldate in maglia morbida con interno in pile: premi il pulsante e senti il calore sotto la pianta del piede. Spedizione gratuita in tutta Italia.',
    badge: 'PIEDI CALDI TUTTO L\'INVERNO 🔥',
    sub: "Ciabatte in maglia morbida con interno in pile e soletta riscaldata: premi il pulsante e senti il calore sotto la pianta del piede. Per chi ha sempre i piedi freddi, per la casa con il riscaldamento al minimo, per le sere sul divano.",
    chips: ['🔥 Soletta riscaldata', '🧶 Maglia morbida e pile', '🔘 Un solo pulsante', '🎁 Regalo perfetto'],
    blocchi: [
      ['img/calde-2.jpg', '', 'Per chi ha sempre i piedi freddi',
       "Sul divano con una coperta e una tazza calda: le ciabatte riscaldate sono il pezzo che mancava. Anche il gatto approva."],
      ['img/calde-3.jpg', '', 'Un pulsante, ed è subito caldo',
       "Premi il pulsante sul lato: si illumina di rosso quando il calore è acceso. Lo spegni allo stesso modo."],
      ['img/calde-1.jpg', '', 'Morbide come una coperta',
       "Fuori una maglia morbida, dentro il pile. Calde anche da spente, caldissime da accese."]
    ],
    faq: [
      ['Che taglia prendo?', 'Scegli la tua taglia di scarpe: le ciabatte sono divise in coppie di numeri (35-36, 37-38…). Se sei a metà, prendi la taglia più grande.'],
      ['Come si scaldano?', 'Con una soletta riscaldante sotto la pianta del piede, che accendi e spegni con il pulsante sul lato. Segui le istruzioni nella confezione per la ricarica.'],
      ['Si possono lavare?', 'Togli sempre la parte elettrica prima di pulirle e segui le istruzioni di lavaggio nella confezione.']
    ]
  },

  caviglie: {
    titolo: 'Massaggiatore Riscaldato per Caviglie — Soleo',
    meta: 'Calore, compressione ad aria e vibrazione per caviglie e piedi stanchi dopo un turno lungo. Pensato per infermiere, parrucchiere, cuochi e commesse. Spedizione gratuita in tutta Italia.',
    badge: 'PENSATO PER I TURNI DA 12 ORE 🦶',
    sub: "Lo infili a fine turno e metti i piedi su. Due camere d'aria stringono dolcemente il collo del piede e la caviglia, le piastre riscaldanti scaldano i lati del piede e il tallone, e i punti di vibrazione lavorano lungo la pianta. Dieci minuti sul divano e torni a sentirti una persona.",
    chips: ['🔥 Calore avvolgente', '🫧 Compressione ad aria', '〰️ Punti di vibrazione', '🎁 Il regalo che userà davvero'],
    blocchi: [
      ['img/ankle-4.jpg', '', 'Calore, pressione e vibrazione — tutto insieme',
       "Dentro la fascia ci sono due camere d'aria — una sul collo del piede, una sulla caviglia — che si gonfiano e si sgonfiano con un ritmo lento. Le piastre riscaldanti stanno sul lato del piede e sul tallone, e piccoli punti di vibrazione corrono lungo la pianta."],
      ['img/ankle-3.jpg', '', 'Un pulsante, display digitale',
       "Il comando sta sul lato esterno della caviglia, così non devi mai piegarti a cercarlo. Premi, scegli l'impostazione sul display, fatto."],
      ['img/ankle-2.jpg', '', 'Si mette in pochi secondi',
       "Una fascia morbida in neoprene intorno a tallone e caviglia, dita libere, con un cinturino elastico sul davanti del piede. Taglia unica regolabile."],
      ['img/ankle-6.jpg', 'center 35%', 'Per chi non si siede mai',
       "Infermiere, OSS, parrucchiere, cuochi, magazzinieri, commesse e camerieri: se passi più di 10 ore in piedi, questo diventa il momento della giornata che aspetti di più."]
    ],
    faq: [
      ['È un massaggiatore singolo o un paio?', 'Un paio: ogni ordine da "1 paio" contiene due massaggiatori, uno per caviglia.'],
      ['Va bene per il mio piede?', 'È taglia unica, con cinturino elastico e fascia flessibile in neoprene, pensata per adattarsi alla maggior parte dei piedi adulti. Le dita restano libere.'],
      ['È un dispositivo medico?', NO_MEDICO],
      ['Per quanto tempo lo uso?', "Una sessione da 10-15 minuti è perfetta dopo il turno. Fai una pausa tra una sessione e l'altra e segui sempre le istruzioni nella confezione."]
    ]
  },

  piede: {
    titolo: 'Ciabatte a Forma di Piede — Soleo',
    meta: 'Ciabatte a forma di piede, con dita e unghie: da lontano sembri scalzo. Il regalo di Natale di cui parleranno per anni. Spedizione gratuita in tutta Italia.',
    badge: 'IL REGALO DI CUI PARLERANNO PER ANNI 😂',
    sub: "Ciabatte a forma di piede, con dita e unghie: da lontano sembri scalzo, da vicino… pure. La nonna non approva. Tutti gli altri sì.",
    chips: ['😂 Effetto piedi nudi', '🛁 Morbide e lavabili', '🏠 Perfette in casa', '🎁 Regalo divertente'],
    blocchi: [
      ['img/piede-2.jpg', '', 'Sembrano veri. Troppo veri.',
       "Dita, unghie e pianta del piede: l'effetto \"piedi nudi\" è così realistico che qualcuno ti chiederà perché giri scalzo."],
      ['img/piede-1.jpg', '', 'Morbide e lavabili',
       "Materiale morbido che si lava in un attimo: ideali in casa, in bagno e per le sorprese a Natale."]
    ],
    faq: [
      ['Che taglia prendo?', 'Scegli la tua taglia di scarpe: le ciabatte sono divise in coppie di numeri (35-36, 37-38…). Se sei a metà, prendi la taglia più grande.'],
      ['Si possono lavare?', 'Sì, a mano con acqua e sapone neutro. Lasciale asciugare all\'aria.']
    ]
  }
};

/* stesse domande su tutte le pagine */
const FAQ_COMUNI = [
  ['Come funzionano gli sconti bundle?', `Più pezzi metti nel carrello, più risparmi su tutto: 2 pezzi -${S2}%, 3 o più -${S3}%. Si applica da solo, senza codici.`],
  ['Quanto ci mette la spedizione?', "Gli ordini vengono preparati in 1-2 giorni lavorativi, poi la consegna richiede 7-12 giorni lavorativi. La spedizione è gratuita in tutta Italia e ricevi il numero di tracciamento via email appena il pacco parte."],
  ['Resi e rimborsi', 'Puoi restituire il tuo ordine entro 14 giorni dalla consegna (diritto di recesso). Le spese di restituzione sono a carico del cliente e il rimborso arriva dopo che abbiamo ricevuto e controllato il prodotto. Tutti i dettagli in <a href="shipping.html#returns">Spedizioni e resi</a>.']
];

/* ============================================================
   PAGE PARTS
   ============================================================ */
const PM_MANCA = `<script>function pmManca(i){if(!i||i.dataset.m)return;i.dataset.m=1;i.style.display='none';var d=document.createElement('div');d.className='manca';d.innerHTML='<b>📷</b>'+(i.getAttribute('src')||'');i.parentNode.appendChild(d);}</script>`;

const ICONA = 'img/favicon.png';

function chiaro(hex) {   // very light version of the accent color, for badges
  const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const m = x => Math.round(x + (255 - x) * 0.88);
  return '#' + [m(r), m(g), m(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}

const TOPBAR = `<div class="topbar">Spedizione gratuita in tutta Italia · Fino al -${S3}% con i bundle</div>`;

const SOLE = `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M5 22a11 11 0 0 1 22 0"/><path d="M3 26h26"/><path d="M16 4v4M6.5 8.5l2.8 2.8M25.5 8.5l-2.8 2.8M2 16h3M27 16h3"/></svg>`;
const HEADER = `<header><div class="wrap testa-in"><a class="logo" href="index.html" aria-label="Soleo, torna alla home">${SOLE}<span>Soleo</span></a><nav><a href="index.html#shop">Prodotti</a><a href="contact.html">Contatti</a></nav></div></header>`;
const onda = (dir, col) => dir === 'su'
  ? `<svg class="onda su" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 34C260 4 520 4 760 26s520 30 680 4V60H0z" fill="${col}" opacity=".35"/><path d="M0 40C300 14 560 18 800 36s460 22 640 2V60H0z" fill="${col}"/></svg>`
  : `<svg class="onda giu" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h1440v26c-180 26-420 30-680 8S260 6 0 30z" fill="${col}"/></svg>`;

const FOOTER = `<div class="pie-onda">${onda('su', '#c8623a')}</div>
<footer>
  <div class="wrap">
    <div class="logo" style="justify-content:center;color:#fff;margin-bottom:14px">${SOLE}<span>Soleo</span></div>
    <a href="index.html">Tutti i prodotti</a>
    <a href="terms.html">Termini di vendita</a>
    <a href="privacy.html">Privacy e cookie</a>
    <a href="shipping.html">Spedizioni e resi</a>
    <a href="contact.html">Contatti</a>
    <div class="ragione">
      Soleo · Email: ${C.email}<br>
      Prezzi in euro, IVA inclusa. I colori possono variare leggermente rispetto alle foto a seconda dello schermo.
    </div>
    <div class="pagamenti" style="margin-top:16px"><span>VISA</span><span>Mastercard</span><span>Amex</span><span>Apple Pay</span><span>G Pay</span></div>
  </div>
</footer>`;

const ANALYTICS = `<!-- Vercel Web Analytics: visits and purchases, no cookies -->
<script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
<script defer src="/_vercel/insights/script.js"></script>`;

function card(id, etichetta) {
  const p = C.prodotti[id];
  return `<a class="card" href="${p.pagina}">
      <div class="shot">${etichetta ? `<span class="etq">${etichetta}</span>` : ''}<img src="${p.foto[0]}" alt="${esc(p.nome)}" loading="lazy" onerror="pmManca(this)"></div>
      <div class="info"><span class="nm">${esc(p.nome)}</span><span class="pr">${barr(p)}${fmt(p.prezzo)} <small>· 2 pezzi -${S2}%</small></span><span class="vai">Scopri →</span></div>
    </a>`;
}

function head({ titolo, meta, url, og, accento, tipo, prezzo }) {
  return `<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titolo)}</title>
<meta name="description" content="${esc(meta)}">
<meta name="theme-color" content="#000000">
<link rel="canonical" href="${url}">
<link rel="icon" href="${ICONA}">
<!-- link preview on WhatsApp, Instagram, Facebook, Telegram -->
<meta property="og:type" content="${tipo}">
<meta property="og:site_name" content="Soleo">
<meta property="og:locale" content="it_IT">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(titolo)}">
<meta property="og:description" content="${esc(meta)}">
<meta property="og:image" content="${SITO}/${og}">
${prezzo ? `<meta property="product:price:amount" content="${(prezzo / 100).toFixed(2)}">
<meta property="product:price:currency" content="EUR">
` : ''}<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="fonts/lora-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="stile.css">
${accento ? `<style>:root{--accento:${accento};--accento-chiaro:${chiaro(accento)}}</style>\n` : ''}${PM_MANCA}
</head>`;
}

/* ---------- product page ---------- */
function paginaProdotto(id) {
  const p = C.prodotti[id], t = Object.assign({}, T[id], MOD[id] || {});
  const url = `${SITO}/${p.pagina}`;
  const faq = [...t.faq, ...FAQ_COMUNI];
  const altri = C.visibili.filter(x => x !== id);

  return `${head({ titolo: t.titolo, meta: t.meta, url, og: t.og || p.foto[0], accento: p.accento, tipo: 'product', prezzo: p.prezzo })}
<body data-prodotto="${id}">

${TOPBAR}

${HEADER}

<div class="wrap">
  <section class="hero">

    <div class="gallery">
      <div class="shot principale" id="principale">
        <img id="fotoMain" src="${p.foto[0]}" alt="${esc(p.nome)}" onerror="pmManca(this)">
      </div>
      <div class="dots" id="dots"></div>
      <div class="thumbs" id="thumbs"></div>
    </div>

    <div class="info">
      <h1>${esc(p.nome)}</h1>
      <div class="prezzo-top">${barr(p)}${fmt(p.prezzo)}<small>${p.prezzoNota || 'al ' + p.unita[0]} · spedizione gratuita</small></div>

      <ul class="punti">
        ${t.chips.map(c => `<li>${c}</li>`).join('\n        ')}
      </ul>

      <div class="divisore">Bundle e risparmio</div>
      <div class="offerte" id="offerte"></div>
${p.opzioni.length ? `
      <div class="etichetta">SCEGLI LE OPZIONI</div>` : ''}
      <div id="pezzi"></div>

      <div class="natale" id="natale" hidden>🎄 <span>Ordina entro <b id="natale-data"></b> per riceverlo prima di Natale</span></div>

      <button class="cta" id="compra" type="button">Aggiungi al carrello</button>

      <div class="pagamenti"><span>VISA</span><span>Mastercard</span><span>Amex</span><span>Apple Pay</span><span>G Pay</span></div>

      <div class="info-acc">
        <details><summary>✨ Com'è fatto</summary><p>${t.sub}</p></details>
        <details><summary>🚚 Spedizione gratuita e tracciata</summary><p>Prepariamo l'ordine in 1-2 giorni lavorativi, poi la consegna richiede 7-12 giorni lavorativi. Ricevi il numero di tracciamento via email appena il pacco parte.</p></details>
        <details><summary>↩️ Reso entro 14 giorni</summary><p>Puoi restituire il prodotto entro 14 giorni dalla consegna. Tutti i dettagli in <a href="shipping.html#returns">Spedizioni e resi</a>.</p></details>
      </div>
    </div>

  </section>
</div>

<!-- ---------- racconto: titoli grandi + foto grandi ---------- -->
${t.blocchi.map(([img, pos, h, testo]) => `<section class="storia">
  <div class="wrap">
    <h2>${h}</h2>
    <p>${testo}</p>
    <div class="foto"><img src="${img}"${pos ? ` style="object-position:${pos}"` : ''} alt="${esc(h)}" loading="lazy" onerror="pmManca(this)"></div>
  </div>
</section>`).join('\n')}
${altri.length ? `
<!-- ---------- other products: pushes the bundle ---------- -->
<section class="altri">
  <div class="wrap">
    <h2>Completa il bundle: 2 pezzi -${S2}%, 3 o più -${S3}%</h2>
    <div class="griglia">
      ${altri.map(x => card(x)).join('\n      ')}
    </div>
  </div>
</section>
` : ''}
<!-- ---------- faq ---------- -->
${onda('su', '#c8623a')}
<section class="fascia">
  <div class="wrap" style="max-width:760px">
    <h2>Domande frequenti</h2>
${faq.map(([q, a]) => `    <details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
  </div>
</section>
${onda('giu', '#c8623a')}

${FOOTER}

<div class="sticky" id="sticky">
  <div class="p" id="prezzoSticky">${barr(p)}${fmt(p.prezzo)}<small>1 ${p.unita[0]}</small></div>
  <button class="cta" id="compra2" type="button">Aggiungi al carrello</button>
</div>

<script src="catalogo.js"></script>
<script src="carrello.js"></script>
<script src="pagina-prodotto.js"></script>
${ANALYTICS}
<script defer src="https://pijamamania.it/ct.js" data-store="soleo"></script>
</body>
</html>
`;
}

/* ---------- homepage ---------- */
function homepage() {
  const min = Math.min(...C.visibili.map(id => C.prodotti[id].prezzo + Math.min(0, ...C.prodotti[id].opzioni.flatMap(o => o.valori.map(v => v.piu || 0)))));
  const etichette = { massaggiatore: 'IL PIÙ REGALATO', calde: 'NOVITÀ' };
  return `${head({ titolo: 'Soleo — Relax per piedi e gambe', meta: `Massaggiatori per piedi e caviglie, ciabatte riscaldate e ciabatte pazze. Spedizione gratuita in tutta Italia, -${S2}% su 2 pezzi e -${S3}% da 3 in su.`, url: SITO + '/', og: 'img/mass-1.jpg', tipo: 'website' })}
<body>

${TOPBAR}

${HEADER}

<section class="home-top">
  <div class="home-foto"><img src="img/mass-1.jpg" alt="Relax sul divano con il massaggiatore piedi Soleo"></div>
  <div class="home-titolo">
    <h1>Il relax che i tuoi piedi aspettano tutto il giorno</h1>
    <p>Massaggiatori riscaldati, ciabatte che scaldano e ciabatte che fanno ridere. Per te, o da regalare a chi non si siede mai.</p>
    <a class="cta" href="#shop">Scopri i prodotti</a>
  </div>
</section>

<section class="altri" id="shop">
  <div class="wrap">
    <h2>I prodotti Soleo</h2>
    <div class="griglia">
      ${C.visibili.map(id => card(id, etichette[id])).join('\n      ')}
    </div>
  </div>
</section>

${onda('su', '#c8623a')}
<section class="fascia">
  <div class="wrap">
    <h2>Perché Soleo</h2>
    <div class="vantaggi">
      <div><span class="em">🦶</span><b>Solo piedi e gambe</b>Facciamo una cosa sola: far stare bene i tuoi piedi, dal relax alla risata.</div>
      <div><span class="em">🎁</span><b>2 pezzi -${S2}%, 3+ -${S3}%</b>Gli sconti bundle si applicano da soli nel carrello, anche su prodotti diversi.</div>
      <div><span class="em">🚚</span><b>Spedizione gratuita</b>In tutta Italia, con tracciamento via email appena il pacco parte.</div>
      <div><span class="em">💬</span><b>Persone vere</b>Scrivi a ${C.email} e ti risponde una persona vera.</div>
    </div>
  </div>
</section>
${onda('giu', '#c8623a')}

<section class="wrap" style="max-width:760px">
  <h2>Domande frequenti</h2>
${FAQ_COMUNI.map(([q, a]) => `  <details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
</section>

${FOOTER}

<script src="catalogo.js"></script>
<script src="carrello.js"></script>
${ANALYTICS}
<script defer src="https://pijamamania.it/ct.js" data-store="soleo"></script>
</body>
</html>
`;
}

/* ---------- write files ---------- */
const scritti = [];
for (const id of C.ordine) {
  const f = C.prodotti[id].pagina;
  fs.writeFileSync(path.join(RADICE, f), paginaProdotto(id));
  scritti.push(f);
}
fs.writeFileSync(path.join(RADICE, 'index.html'), homepage());
scritti.push('index.html');
console.log('Pagine generate:\n  ' + scritti.join('\n  '));

/* vercel.json: prodotti visibili raggiungibili, quelli nascosti rimandano alla home
   (il file resta, pronto da riattivare). Tutto il resto del file non si tocca. */
{
  const vjF = path.join(RADICE, 'vercel.json');
  const vj = JSON.parse(fs.readFileSync(vjF, 'utf8'));
  const sorg = new Set(C.ordine.flatMap(id => { const f = C.prodotti[id].pagina; return ['/' + f, '/' + f.replace('.html', '')]; }));
  if (vj.rewrites) vj.rewrites = C.visibili.map(id => ({ source: '/' + C.prodotti[id].pagina.replace('.html', ''), destination: '/' + C.prodotti[id].pagina }))
    .concat(vj.rewrites.filter(r => !sorg.has(r.source)));
  const altri = (vj.redirects || []).filter(r => !(sorg.has(r.source) && r.destination === '/'));
  const nasc = C.ordine.filter(id => C.prodotti[id].nascosto).flatMap(id => { const f = C.prodotti[id].pagina; return ['/' + f, '/' + f.replace('.html', '')]; })
    .map(source => ({ source, destination: '/', permanent: false }));
  if (altri.length || nasc.length) vj.redirects = altri.concat(nasc); else delete vj.redirects;
  fs.writeFileSync(vjF, JSON.stringify(vj, null, 2) + '\n');
}
