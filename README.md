# Transport & Tours Kenya

The public website is a React application built with Vite and prerendered for search engines. Production hosting uses Vercel: the static site is built into `dist/public`, while request handlers live in `api/` as Vercel serverless functions.

## Development

- `pnpm install --frozen-lockfile`: install dependencies.
- `pnpm dev:static`: run the Vite development server, including the local adapter for the Vercel API handlers.
- `pnpm build:static`: build the site and prerender its public routes.
- `pnpm check`: run TypeScript checks.
- `pnpm test`: run the automated tests.

Vercel is configured to run `pnpm build:static` and publish `dist/public`. The `api/` directory contains the serverless endpoints.

## Journey enquiries

The Plan My Journey form posts to `/api/plan-journey`. Configure these environment variables in Vercel Project Settings → Environment Variables:

- `RESEND_API_KEY`: Resend API key.
- `RESEND_FROM_EMAIL`: verified sender, for example `Transport & Tours Kenya <journeys@your-domain>`.
- `JOURNEY_ENQUIRY_TO`: optional recipient; defaults to `hello@transporttourskenya.com`.
- `HUBSPOT_ACCESS_TOKEN`: optional HubSpot private-app token. When set, enquiries create or update a contact and attach the trip details as a CRM note.

Configure the secrets before accepting live enquiries; the form reports a clear configuration message if email delivery is not ready.

## Public form protection

The production Vercel project has an active Firewall rate-limit rule covering POST requests to both `/api/plan-journey` and `/api/subscribe`: 5 requests per client IP per 10-minute fixed window. Excess requests receive Vercel's default HTTP 429 response before reaching the serverless functions.

The API also retains a small process-local limiter as a secondary best-effort check. It is not the production-wide enforcement mechanism because serverless instances do not share memory. Vercel WAF counters are shared at the edge but tracked per region, so clients distributing requests across multiple regions may exceed the configured per-region threshold. Recreate this rule when deploying the project to another Vercel project; it is managed in Vercel Firewall, not in this repository.

## Public pages

- `/day-excursions` lists the six excursions and inclusions from the supplied brief.
- `/signature-safaris` presents the Maasai Mara – Kichwa Tembo package.
