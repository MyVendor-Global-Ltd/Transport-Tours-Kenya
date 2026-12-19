# Transport & Tours Kenya

React / Express / tRPC / Drizzle starter, adapted from the Sandbox web-db-user template.

- `pnpm dev`: development server; honors `PORT` (default 3000).
- `pnpm build` / `pnpm start`: build and serve `dist/index.js` and `dist/public/`.
- `pnpm db:migrate`: apply checked-in migrations. `pnpm db:push`: generate and apply new schema changes.
- `pnpm check` / `pnpm test`: types and application tests.

## Journey enquiries

The Plan My Journey form posts to the Vercel serverless function at
`/api/plan-journey`. Configure these environment variables in Vercel Project
Settings → Environment Variables (and in a local `.env` when testing the API):

- `RESEND_API_KEY`: Resend API key.
- `RESEND_FROM_EMAIL`: verified sender, for example `Transport & Tours Kenya <journeys@your-domain>`.
- `JOURNEY_ENQUIRY_TO`: optional recipient; defaults to `hello@transporttourskenya.com`.
- `HUBSPOT_ACCESS_TOKEN`: optional HubSpot private-app token. When set, enquiries
  create or update a contact and attach the trip details as a CRM note.

Configure the secrets before accepting live enquiries; the form reports a clear
configuration message if email delivery is not ready.

## Package pages

- `/day-excursions` lists the six excursions and inclusions from the supplied brief.
- `/signature-safaris` presents the Maasai Mara – Kichwa Tembo package.

Start with the Webdev skill's default-template guide. Platform login, storage, payments and service contracts live in its shared references; read the relevant capability before extending its helper.

`server/_core/publicConfig.ts` exposes only named public runtime values. Private keys stay server-side. The platform serves managed `/manus-storage/` assets; the application does not register a second proxy.

Platform configuration is readable and editable through `webdev.config`. Default settings are initial values, not enforced constraints. The agent may modify the files, commands and configuration or follow the flexible guide for another stack.
