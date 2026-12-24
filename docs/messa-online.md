# Struttura e messa online

## Cartelle
- `client/src/content/`: tutti i contenuti (`site.ts`), testi del PDF (`pdf.json`), titoli e descrizioni SEO (`routes.ts`), crediti foto
- `client/src/pages/`, `client/src/components/`: pagine e layout
- `api/`: funzioni Vercel (`plan-journey`, `subscribe`, `csrf`; controlli comuni in `_security.ts`)
- `scripts/prerender.mjs`: HTML statico, meta, sitemap, robots
- `vercel.json`: build, redirect e header di sicurezza
- `server/`, `drizzle/`: base per il futuro CMS, non pubblicata

## Anteprima per il cliente
`npx vercel` (crea un'anteprima, non la produzione). Il sito è `noindex` finché non imposti `SITE_INDEXABLE=true`. Con il dominio vero imposta `SITE_URL`.

## Checklist
1. Vercel: importa il repository (la configurazione è in `vercel.json`).
2. Resend: verifica il dominio (record SPF e DKIM nel DNS).
3. Variabili d'ambiente in Vercel: `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `JOURNEY_ENQUIRY_TO`, facoltativa `HUBSPOT_ACCESS_TOKEN`. Mai nel codice o nel frontend.
4. Dominio: aggiungilo in Vercel e imposta i record DNS indicati. Il certificato HTTPS viene emesso e rinnovato da Vercel.
5. Imposta `SITE_URL` con il dominio vero e, dopo l’approvazione dei testi, `SITE_INDEXABLE=true`.
6. HSTS include i sottodomini: controlla che tutti servano HTTPS.
7. Vercel Firewall: aggiungi un limite di richieste su `/api/*`. Quello nel codice vale solo per singola istanza.
8. Dopo la pubblicazione: invia un modulo di prova, controlla gli header su securityheaders.com, invia la sitemap a Google Search Console.

## Prima del lancio
- Completare le parti tra [parentesi] di Privacy, Terms e Cancellation e farle rivedere.
- Sostituire i testi con etichetta "Draft" (`site.ts`, `Home.tsx`, `Company.tsx`) e gli articoli di esempio.
- Scrivere a mano le descrizioni SEO in `routes.ts`.
- Sostituire le foto illustrative con quelle dell'azienda.
- Verificare i testi del calendario stagionale (`client/src/data/kenyaSeasonalData.ts`).

## Non ancora fatto
- CMS con pannello di amministrazione: serve scegliere database e accesso.
