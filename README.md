# Free Trucking Authority

DOT & FMCSA filing services website – a **QP Trucking** service, intended to live on a subdomain such as
`https://authority.qptrucking.com`.

React 19 + Vite + Tailwind 4 frontend, small Express API for form submissions, e-mail notifications and
server-side FMCSA carrier lookups.

---

## Quick start

```bash
cp .env.example .env        # fill in phone/email/SMTP – see below
npm install
npm run dev:all             # web on :3000, API on :3001 (proxied at /api)
```

| Script            | What it does                                                    |
| ----------------- | --------------------------------------------------------------- |
| `npm run dev:all` | Frontend + API with hot reload                                  |
| `npm run build`   | Production build to `dist/`                                     |
| `npm start`       | Serves `dist/` **and** the API from one Node process on `$PORT` |
| `npm test`        | Smoke tests: every route renders, UCR form submits end-to-end   |
| `npm run lint`    | Strict type-check of frontend and server                        |

---

## Services & forms

Every service has an info page (what it is, who needs it, **what the customer must have ready**, turnaround, cost)
and a multi-step form with validation, a review step, a consent certification and a confirmation screen with a
reference number.

| Service                     | Route                          | What we collect (researched against FMCSA / UCR / CHP requirements)                                                                                          |
| --------------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| New USDOT number            | `#/usdot/apply`                | Entity type, legal name/DBA, EIN or SSN, physical + mailing address, interstate/intrastate, carrier roles, hazmat/passengers, cargo classes, vehicle & driver counts, certifying official |
| Operating authority (MC)    | `#/operating-authority/apply`  | USDOT lookup (or new), request type (new/add/reinstate/transfer), authority types ($300 each), insurance status, cargo → required liability limit, BOC-3 & UCR add-ons |
| UCR registration            | `#/ucr/apply`                  | USDOT/MC lookup, base state (flags non-UCR states), registrant type, interstate power units → **bracket + live fee** (2025/26 schedule), renewal & unpaid prior years |
| MCS-150 update              | `#/mcs-150/apply`              | USDOT lookup + EIN/SSN verification, reason(s) for filing, updated name/address/phone, operation class, fleet by type, drivers, last-year mileage, official |
| BOC-3 process agent         | `#/boc-3/apply`                | USDOT/MC docket, legal name & address exactly as on record, entity role, reason, pending-authority flag, authorized signer                                    |
| California CA# / MCP        | `#/ca-number/apply`            | USDOT + EIN, CA address, new CA# / MCP / renewal / update, for-hire vs private, hazmat, HHG, vehicle count, workers' comp, insurance, EPN & drug program status |
| Drug & Alcohol Clearinghouse| `#/clearinghouse/apply`        | Service type (employer, owner-op, driver, queries, C/TPA), USDOT, CDL driver count, Login.gov status, existing account, C/TPA name, query type & count, driver CDL state + last 4 |
| Safety audit help           | `#/safety-audit/apply`         | USDOT, audit type, notice date & format, current rating, fleet/hazmat/passenger, records-ready checklist, ELD provider, recent accidents/OOS, concerns       |
| Quick requests / contact    | `#/request/<type>`             | Compliance check, USDOT PIN, authority letter, UCR receipt, question – with preferred contact method                                                          |
| Application status          | `#/status`                     | Reference number + e-mail → status timeline + specialist notes                                                                                                |
| **Team dashboard**          | `#/admin`                      | Sign in with `ADMIN_TOKEN`; search/filter submissions, view every answer, change status, message the customer, internal notes, CSV export                    |

Pricing (service fees and the UCR / FMCSA government fee table) lives in one place: `src/config/site.ts`.

---

## Configuration (`.env`)

**Public (baked into the frontend build):**

```
VITE_SITE_URL=https://authority.qptrucking.com
VITE_PHONE=800-555-0199          # ← replace with the real number
VITE_EMAIL=compliance@qptrucking.com
VITE_CHAT_URL=                   # WhatsApp / Tawk / Crisp link; blank = contact form
```

**Server only (never sent to the browser):**

```
NOTIFY_EMAIL=filings@qptrucking.com   # where new-submission alerts go
SMTP_HOST / SMTP_PORT / SMTP_USER / SMTP_PASS / SMTP_FROM
ADMIN_TOKEN=<long random string>       # protects /api/admin/*
DATA_DIR=/var/data/fta                 # persistent disk for submissions.json
FMCSA_WEBKEY=                          # free key → https://mobile.fmcsa.dot.gov/QCDevsite/
GEMINI_API_KEY=                        # optional last-resort lookup
```

Carrier lookup tries, in order: FMCSA QCMobile API (if `FMCSA_WEBKEY`), the public SAFER snapshot page, then
Gemini (if key). If all fail the customer can always continue and type details manually.

---

## API

| Method | Path                          | Auth           | Purpose                                            |
| ------ | ----------------------------- | -------------- | -------------------------------------------------- |
| GET    | `/api/health`                 | –              | Liveness + which integrations are configured       |
| GET    | `/api/carrier?type=dot&q=123` | –              | FMCSA carrier snapshot                             |
| POST   | `/api/submissions`            | –              | Store a form; e-mails team + customer confirmation |
| GET    | `/api/submissions/:ref?email=`| –              | Customer status check                              |
| GET    | `/api/admin/submissions`      | Bearer token   | List every submission (JSON)                       |
| GET    | `/api/admin/submissions.csv`  | Bearer token   | Spreadsheet export                                 |
| PATCH  | `/api/admin/submissions/:ref` | Bearer token   | `{status, publicNotes, internalNotes}`             |

Statuses: `received → in_review → (awaiting_customer) → filed → completed`, or `cancelled`.
Your team manages these from the dashboard at `#/admin` (no curl needed). "Message to customer" is shown on the
customer's status page; internal notes never leave the server's admin endpoints.

Submissions are stored in Upstash Redis when its REST credentials are present (Vercel), otherwise in
`DATA_DIR/submissions.json` (VPS/Docker – no database to provision). Both backends live in `server/store.ts`;
swap in Postgres/MySQL later if volume requires it – nothing else changes.

---

## Deploying to `authority.qptrucking.com`

### Option A – Vercel (the project is already connected)

`vercel.json` is included: the Vite build is served from the CDN and every `/api/*` request runs the same
Express app as a serverless function (`api/index.ts`). Serverless functions have no persistent disk, so a
database is required for submissions:

1. **Storage** → **Create Database** → **Upstash Redis** (free tier). Connect it to this project – Vercel
   injects `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` (older `KV_REST_API_*` names also work).
   Without it the API responds 500 on submit instead of silently losing data.
2. **Settings → Environment Variables**: `ADMIN_TOKEN`, `NOTIFY_EMAIL`, `SMTP_*`, `VITE_PHONE`, `VITE_EMAIL`,
   `VITE_SITE_URL=https://authority.qptrucking.com` (VITE_* vars are baked in at build time – redeploy after changing).
3. **Settings → Domains** → add `authority.qptrucking.com` and create the CNAME Vercel shows at your DNS provider.
4. Check `https://authority.qptrucking.com/api/health` – `store` should read `upstash-redis` and `email` `true`.

> **"Deployment Blocked – commit email could not be matched to a GitHub account"** – on the Hobby plan every
> commit author must be a GitHub user with access to the repo. Commits are authored as `va-saul`; if you commit
> from another machine, run `git config user.email <your GitHub e-mail>` first.

### Option B – single Node process (VPS / Docker / Render / Railway)

Works on any VPS, Render, Railway, Fly.io, DigitalOcean App Platform, etc.

```bash
npm ci && npm run build
PORT=3001 npm start          # serves dist/ + /api
```

Put Nginx / Caddy / the platform's proxy in front with TLS, or use the included `Dockerfile`:

```bash
docker build -t fta .
docker run -p 80:3001 --env-file .env -v fta-data:/app/data fta
```

DNS: add an `A`/`CNAME` record for `authority` → your host. The Express server sets no host restrictions, so
any subdomain works.

### Option C – static frontend on the existing qptrucking.com host (cPanel/Bluehost) + API elsewhere

1. `npm run build`, upload the contents of `dist/` to the subdomain's document root.
2. Upload `deploy/.htaccess` alongside it – it forwards `/api/*` to wherever the Node API runs
   (edit the URL inside) and sets caching headers.
3. Run the API with Option A on any small Node host and set `NOTIFY_EMAIL`/SMTP there.

The frontend uses hash routes (`#/ucr/apply`) precisely so it works on plain static hosting with no rewrite
rules and the browser back button behaves.

### Before go-live checklist

- [ ] Real phone number / e-mail in `.env` (`VITE_PHONE`, `VITE_EMAIL`, `NOTIFY_EMAIL`)
- [ ] SMTP credentials tested (`GET /api/health` shows `"email": true`)
- [ ] On Vercel: Upstash Redis connected (`/api/health` shows `"store": "upstash-redis"`)
- [ ] `ADMIN_TOKEN` set to a long random value
- [ ] Review service fees in `src/config/site.ts`
- [ ] Optional: request a free FMCSA QCMobile web key for reliable carrier lookups
- [ ] Replace `public/og-image.png` / icons with QP Trucking branding if desired

---

## Project layout

```
server/            Express API (app, index=Node entry, store, mailer, validate, carrierLookup)
api/index.ts       Vercel serverless entry (re-exports the Express app)
vercel.json        Vercel build/rewrites/headers
src/
  config/site.ts   Branding, contact info, pricing – edit here
  lib/router.ts    Hash router + section scrolling
  lib/useWizard.ts Shared multi-step form state machine
  components/
    ui/Form.tsx        Inputs, selects, steppers, option cards, progress, review rows
    ui/FormShell.tsx   FormPage, CarrierLookup, CarrierCard, ContactFields, ReviewStep, SuccessScreen
    forms/*.tsx        One file per service
    BottomNav.tsx      Mobile app-style bottom navigation
    CategoryInfo.tsx   Service info pages (what you'll need, cost, turnaround)
    StatusCheck.tsx    Customer status page
  services/          API clients (carrier lookup, submissions) + validators
public/              Icons, manifest, robots.txt
deploy/.htaccess     For static-host deployments
```
