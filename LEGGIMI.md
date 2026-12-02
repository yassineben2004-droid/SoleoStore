# Soleo — store (ex Ciabatte Pazze) · soleostore.eu

Store italiano di prodotti per piedi e gambe. Stesso motore di PijamaMania / AfterShift:
sito statico + checkout Stripe sul nostro dominio + email di conferma dalla Gmail.

## Prodotti e prezzi (in `catalogo.js`)
| Prodotto | Prezzo | Opzioni |
|---|---|---|
| Massaggiatore piedi riscaldato | 99,90 € il paio · 59,90 € singolo | Formato |
| Ciabatte riscaldate | 39,90 € | Taglia 35-36 … 45-46 |
| Massaggiatore caviglie (paio) | 69,90 € | taglia unica |
| Ciabatte a forma di piede | 29,90 € | Taglia 35-36 … 45-46 |

Sconti bundle su tutto il carrello: 2 pezzi -10%, 3 o più -15%. Spedizione gratis in Italia.
Niente prezzi barrati (direttiva Omnibus). Numeri d'ordine: SO-xxxxxxxx.

## File
| File | Cosa fa |
|---|---|
| `catalogo.js` | **Prezzi, prodotti, sconti, email.** Unica fonte di verità (sito + server) |
| `strumenti/genera-pagine.js` | Testi delle pagine. Dopo ogni modifica: `node strumenti/genera-pagine.js` |
| `index.html` + pagine prodotto | Generate dallo script (non modificarle a mano) |
| `checkout.html` / `thank-you.html` | Checkout con Stripe Payment Element, pagina di conferma |
| `api/create-payment-intent.js` | Calcola il prezzo sul server e crea il pagamento (EUR) |
| `api/conferma-ordine.js` | Email di conferma al cliente + copia dell'ordine a te |
| `terms.html`, `privacy.html`, `shipping.html`, `contact.html` | Pagine legali in italiano |

## Variabili d'ambiente su Vercel
- `STRIPE_SECRET_KEY` — la `sk_live_` dello stesso account Stripe degli altri store
- `GMAIL_USER` — Gmail da cui partono le email di conferma
- `GMAIL_APP_PASSWORD` — password per le app di Google (16 caratteri, senza spazi)
- `CODICE_TEST` (facoltativa) — con `checkout.html?codice=<valore>` l'ordine costa 0,50 €

## Prima di mandare traffico
- [ ] Email `info@soleostore.eu` attiva (alias/inoltro sul registrar) — oppure cambiarla in `catalogo.js` e nelle pagine legali
- [ ] Dominio soleostore.eu collegato al progetto Vercel
- [ ] Stripe: Apple Pay / Google Pay → registrare soleostore.eu in Payment method domains
- [ ] Ordine di prova con `?codice=` e controllo email
- [ ] Redirect da ciabattepazze.it a soleostore.eu (quando Shopify è chiuso)
