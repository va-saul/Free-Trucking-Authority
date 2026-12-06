# Security audit — FreeTruckingAuthority.com (`knowledgebase`-class site)

Repo: `va-saul/Free-Trucking-Authority` · branch `arena/29c0e544-free-trucking-authority`
Vercel project: `free-trucking-authority` (`prj_Mc67Wi7hG3UHWM3CvT4qTXo9onUR`, team `qptruckingteams`)
Stack: Vite 6 + React 19 SPA with build-time prerender (43 static routes), one Vercel
serverless function (`api/carrier.ts`), third-party HighLevel/LeadConnector chat widget,
`localStorage` cart, no authentication, no database.
Audit date: **2026-12-06** · Rules of engagement: authorized, own systems; read-only
against production; all changes on a branch with regression tests.

> **What this site is not.** There is no login, no session, no user database, no
> file upload, no payment capture (checkout is explicitly disabled in code).
> Attacks 1 and 3 of the master prompt (auth bypass, IDOR/privilege escalation)
> therefore have **no attack surface here** — see §6 for the reasoning. The
> findings below are the ones that actually apply.

---

## 1. Phase 0 — attack-surface map

### Hosts

| Host | Status | Notes |
|---|---|---|
| `www.freetruckingauthority.com` | Vercel project `free-trucking-authority` | apex redirects to `www` |
| `freetruckingauthority.com` | Vercel alias | should 308 → `www` |
| `free-trucking-authority.vercel.app` + team aliases | public by default | `*.vercel.app` is public internet |
| `free-trucking-authority-git-<branch>-*.vercel.app` | preview deployments | `ssoProtection.deploymentType = all_except_custom_domains`, so previews require Vercel SSO ✅ |

`ssoProtection` on this project covers preview URLs; **custom domains are
deliberately exempt** (that is the public site). Confirmed from the project
record rather than assumed.

### Application map

| Surface | File | Trust boundary |
|---|---|---|
| `GET /api/carrier?type=dot\|mc&id=` | `api/carrier.ts` | server; holds `FMCSA_API_Key` (Vercel env, type `sensitive`) |
| Inquiry form | `src/components/InquiryForm.tsx` | browser → optional `VITE_INQUIRY_ENDPOINT` (build-time constant) |
| Cart | `src/shop/Cart.tsx` | browser `localStorage` only |
| Checkout | `src/pages/CheckoutPage.tsx` | **disabled** — `fieldset disabled`, no submit, no payment SDK |
| Chat widget | `index.html` → `widgets.leadconnectorhq.com/loader.js` | third-party script, full DOM access |
| Content pages | `src/data/*` | static, no user input rendered |
| IndexNow submission | `scripts/submit-indexnow.mjs` | build/CI only, public key by design |
| Secret use | `FMCSA_API_Key`, `VITE_INQUIRY_ENDPOINT` | env only; **no secret has a `VITE_` prefix** |

### Identity map
None: no authentication, no cookies, no tokens, no server session. Nothing to
hijack, nothing to enumerate, nothing to rotate. The only "identity" in the app
is the visitor's cart array in `localStorage`, which is validated against the
catalog on load (`findShopItem`) so a crafted payload cannot inject items or markup.

### Crypto inventory (feeds Phase 3)

| Use | Implementation | Algorithm | Notes |
|---|---|---|---|
| Visitor traffic | Vercel edge | TLS 1.3 preferred / 1.2 min, X25519MLKEM768 on by default since 2025-11-07 | verify live per §5 |
| `VITE_INQUIRY_ENDPOINT` transport | `fetch` | platform TLS | HTTPS-only enforced in code |
| FMCSA upstream | `fetch` | TLS 1.2+ | `AbortSignal.timeout(8s)` added |
| IndexNow key | plain text | n/a — **public by design** (search engines fetch it) | not a secret; do not "fix" |
| No JWTs, no cookie signing, no password hashing, no webhook signature verification in this repo | — | — | nothing to migrate |

---

## 2. Findings

Severity uses CVSS v3.1 base scores. "Fix" links to the commit on this branch.

| # | Finding | Sev / CVSS | OWASP | Evidence | Root cause | Fix | Retest |
|---|---|---|---|---|---|---|---|
| **F-1** | **No security headers at all.** `vercel.json` had only redirects/rewrites: no HSTS, CSP, `nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`. Site was frameable (clickjacking of a payment-branded page) and had no XSS containment. | **High** 6.1 | A05 | `vercel.json` pre-fix had no `headers` key; `curl -sI` on the origin showed none of these | Headers were never configured; the platform does not add them by default for static+Vite projects | F-1 + F-2 in `vercel.json` | `tests/security.test.mjs` asserts every header on `/ (.*)` |
| **F-2** | **No Content-Security-Policy**, and the only third-party script is a live CDN loader with full DOM access — a compromise of that CDN was an instant full-site XSS with no containment. | **High** 6.1 | A05/A08 | `index.html` loads `https://widgets.leadconnectorhq.com/loader.js` with no `integrity`, no policy | No CSP; third-party script trusted implicitly | Host-allowlisted CSP (`script-src 'self' + widget host`, `object-src 'none'`, `frame-ancestors 'none'`, `base-uri 'none'`, `form-action 'self'`, `upgrade-insecure-requests`) + report-only twin with `script-src 'self'` for tightening | Build output contains **zero executable inline scripts** (only the JSON-LD data block, which CSP does not govern) — policy is enforceable today, proven by the test that walks every prerendered page |
| **F-3** | **3 high-severity dependency advisories** (`vite ≤ 6.4.3` incl. cross-origin script execution through Vite middleware, `ws` pong-queue DoS, `source-map-js` event-loop DoS); all dependency ranges were `^`-floating so builds were non-reproducible. | **High** 7.5 | A06/A08 | `npm audit` pre-fix: *3 high severity vulnerabilities* | Floating ranges + stale lockfile; no automated upgrade | `npm audit fix` → `vite 6.4.6`, `ws 8.23.1`, `source-map-js 1.2.2`; every direct dependency pinned to an exact version; `engines.node >= 22.11` | `npm audit` → **0 vulnerabilities**; test asserts exact pins + version floors |
| **F-4** | **Unused, mis-classified dependency** `@google/genai@1.52.0` shipped as a *production* dependency (and `vite`/`@vitejs/plugin-react`/`tailwindcss` too). It is never imported anywhere — pure supply-chain and install-time risk. | **Medium** 5.3 | A08 | `grep -r genai src api` → no matches | Left over from an earlier AI experiment | Removed; build tooling moved to `devDependencies` | `npm ls --omit=dev` no longer resolves it; test checks pins |
| **F-5** | **CI action pinned to a moving tag** (`actions/checkout@v4`). A compromised/retargeted tag executes arbitrary code in a job that holds a repo token. | **Medium** 6.5 | A08 | `.github/workflows/indexnow.yml` | Convenience tag | Pinned to immutable SHA `fbc6f399…` (v5, 2026-07-16); `permissions: contents: read` retained; run concurrency added | Test rejects any `uses:` that is not a 40-char SHA |
| **F-6** | **API hardening gaps** in `api/carrier.ts`: any HTTP method accepted (POST/PUT hit a handler that assumes GET, and it is a free amplification target from a form post), **no rate limit**, **no upstream timeout**, and the "not configured" branch leaked provisioning state with a 500. | **Medium** 5.3 | A04/A10 | Pre-fix source; live behaviour reproduced in a local harness | Handler written for the happy path only | `GET`/`HEAD` only (405 + `Allow`), per-IP token bucket (20/min, bounded map, `Retry-After`), `AbortSignal.timeout(8s)`, validation ordered before config lookup so an unavailable service returns a generic 503 | Harness re-attack: `POST → 405`, `id=abc → 400`, 21st request in a minute → `429`; tests assert all of it |
| **F-7** | **Build-time URL used unvalidated as a POST target.** `VITE_INQUIRY_ENDPOINT` was POSTed visitor contact data to whatever string the build env contained — a typo, a stale value, or a compromised build environment turned the contact form into an exfiltration gadget. No length limits on any field; no bot protection. | **Medium** 5.4 | A03/A04 | `InquiryForm.tsx` pre-fix: `const endpoint = process.env.VITE_INQUIRY_ENDPOINT; if (endpoint) fetch(endpoint, …)` | Config trusted implicitly | `resolveInquiryEndpoint()` — HTTPS only, no credentials in URL, host must match the CRM allowlist (LeadConnector / HighLevel / MSGSNDR); every field length-clamped; honeypot + ≥2.5 s fill-time guard; `credentials: "omit"`; `referrerPolicy` set | Tests assert the allowlist logic and that the form imports it |
| **F-8** | **Wrong agency domain in the chat widget** (`agency-website="momentumamp.com"`). Clicking the vendor label in the widget sends visitors to a domain we do not control — a phishing pivot from our own trusted UI. | **Low** 3.1 | A08/A05 | `index.html:31` | Templated snippet never edited | Corrected to `https://www.qptrucking.com` | Test enumerates third-party scripts/assets |
| **F-9** | **No vulnerability-disclosure channel** (`/.well-known/security.txt` missing). | **Low** 2.0 | A05 | RFC 9116 path 404 | Never created | `public/.well-known/security.txt` with contact, expiry 2027-12-31, canonical URL + policy | Test asserts contact + expiry |
| **F-10** | **`robots: index, follow` + public sitemap** flagged in the master prompt as an internal-portal problem. | **Informational** | — | `public/robots.txt`, `<meta name="robots">` | — | **No change — the premise does not apply.** This site is a public marketing/education site (`www.freetruckingauthority.com`), not the KB portal. De-indexing it would delete the business's organic traffic. Explicitly recorded so it is not "fixed" by mistake. | n/a |
| **F-11** | **`API key presence in `process.env.FMCSA_API_Key` (mixed case)** as a second lookup name. | **Informational** | — | `api/carrier.ts` | Legacy name kept for compatibility | Kept and documented; the Vercel project really does use `FMCSA_API_Key` (sensitive), so removing the fallback would break the live endpoint | Covered by F-6 test |

### Deliberate residual risks (accepted, with owner)

| Residual | Why accepted | Compensating control | Owner / review |
|---|---|---|---|
| Widget loader has no SRI | Vendor bundle is unversioned and changes server-side; a hash would break the chat on every vendor deploy | `script-src` limited to the vendor host + `default-src 'self'`; report-only policy monitors for any new inline/eval path; widget serves users, not staff | Brandon Bennett / re-check quarterly |
| `style-src 'unsafe-inline'` retained | Tailwind/`motion` emit `style` attributes on animated elements; a nonce would need a per-request SSR pass | No user-controlled style or class values reach the DOM; `script-src` stays inline-free (the actual XSS sink) | Engineering / revisit if a nonce pipeline lands |
| No `HSTS preload` | Preload is irreversible and requires every sibling subdomain to be HTTPS-ready; `qptrucking.com` still has wildcard parking (see §5) | `max-age=63072000; includeSubDomains` already set | Add preload only after the Porkbun wildcard is deleted and audited |
| Per-instance rate limit | Vercel functions are ephemeral | Platform firewall/WAF + `s-maxage` caching of lookups; move to Upstash/Vercel KV if abuse appears | Engineering |

---

## 3. Phase-2 loop status

| Attack | Result on this site |
|---|---|
| 1 — Auth bypass / session hijacking | **N/A** — no auth, no cookies, no sessions. Only negative test that matters (unknown paths return the SPA shell, no data) is covered by the static prerender. |
| 2 — Injection & XSS | **Clean.** No `dangerouslySetInnerHTML`, no `innerHTML`, no `eval`, no `new Function` (`grep -rn`). All rendering is React text nodes. `localStorage` cart is allowlisted against the catalog. CSP now enforces `script-src` without `unsafe-inline`. Regression: built-HTML sweep across all 43 routes. |
| 3 — Access control / IDOR | **N/A** — no objects to own, no roles, no `isAdmin` anywhere. Checkout is disabled in code (`fieldset disabled`, no submit handler) so the "free order" path does not exist. |
| 4 — SSRF / file / secrets | **Fixed (F-6).** The only outbound fetch takes a digits-only id and hits two fixed FMCSA hosts; no user-controlled URL parameter exists. No upload surface. No `.env`/`.git`/source maps in `dist` (test-verified). |
| 5 — Supply chain / browser / DNS | **Fixed (F-3, F-5, F-8) + monitored.** `npm audit` clean, exact pins, CI action SHA-pinned, one third-party script enumerated, clickjacking closed, no open redirects (`navigateTo` only accepts internal paths). DNS items are platform-side — see §5. |

Loop exit condition (zero open Critical/High) — **met in code**; the three
platform items in §5 must be confirmed before the "Z+" claim is made publicly.

---

## 4. Phase 3 — post-quantum reality check

Verified from the Vercel project record, not assumed:

- **Runtime:** `nodeVersion: "24.x"` on both this project and `qp-trucking-website` ✅
  (matches the KB project). `package.json` now declares `engines.node >= 22.11`
  so the build never silently runs on an unsupported runtime.
- **TLS:** Vercel prefers TLS 1.3, requires ≥ 1.2, and enabled the hybrid
  **X25519MLKEM768** group by default on 2025-11-07. **Still verify live** with
  the two commands in the runbook — platform defaults are not evidence.
- **Certificates:** Vercel issues and auto-renews; there is no manual renewal to
  forget before the 100-day (2027-03-15) and 47-day (2029-03-15) limits.
- **ECDSA P-256 CA key (2027-03-15 Chrome/Edge distrust):** must be checked per
  host from the *live chain*. Nothing in this repo can influence it — if a
  P-256 CA ever appears in the chain, the action is a reissue request to
  Vercel/the CA, logged in the runbook.
- **No post-quantum certificates exist for the public web today.** Do not buy
  one; Google/Cloudflare Merkle-tree certificates are a ~2027 pilot.
- **Crypto inventory:** the only cryptographic material in this repo is the
  IndexNow key (public by design) and the FMCSA API key (a bearer-style secret in
  Vercel env, `sensitive`, server-only). Both are handled without any hand-rolled
  crypto, so there is nothing here to make "crypto-agile" yet — re-run the
  inventory when auth, payments, or webhook signature verification are added.

---

## 5. Platform items that cannot be fixed in this repo (owner action required)

1. **Wildcard Porkbun parking on `qptrucking.com`** — delete the wildcard A
   record so unused names return NXDOMAIN. This blocks `HSTS preload` for the
   whole family and is the largest remaining brand/phishing risk.
2. **CAA record** — restrict issuance for `freetruckingauthority.com` to the CA(s)
   Vercel actually uses; monitor CT logs for rogue certificates.
3. **Chain audit before 2027-03-15** — confirm no ECDSA P-256 CA key in the chain
   for `www.freetruckingauthority.com` (commands in the runbook).
4. **Firewall rule** — add a Vercel WAF rate rule on `/api/carrier` (e.g. 60
   requests / 10 min / IP) to back the in-function burst guard.
5. **SPF/DKIM/DMARC** — this site sends **no** email (the form opens the
   visitor's own mail client or posts to the CRM webhook). The mail-sending
   properties are `circlenetwork`/`qp-trucking-website`; enforce DMARC there.
6. **Branch protection** — require review + status checks on `main`; this branch
   should merge through a PR.

---

## 6. Exit criteria

| Criterion | Status |
|---|---|
| Full loop of the 5 attacks, zero open Critical/High | ✅ in code (1 & 3 N/A by design, documented) |
| HSTS + CSP + `nosniff` + `Referrer-Policy` + `Permissions-Policy` live | ✅ in `vercel.json`; **verify live after deploy** (§5 runbook) |
| `npm audit` clean, secrets scan clean, deps pinned/locked | ✅ 0 vulnerabilities, exact pins, no client-exposed secrets |
| Auth: MFA / session / API authz | N/A — no auth surface exists |
| DNS: no wildcard parking, CAA, DMARC | ❌ owner action (§5) |
| Monitoring / alerting / runbook | ✅ runbook added (`docs/SECURITY-RUNBOOK.md`); uptime + cert-expiry alerts still to be created in the dashboard |

**Z+ is not claimed.** Code-level Critical/High are closed with regression
tests; four platform items in §5 remain and need dashboard/DNS access.
