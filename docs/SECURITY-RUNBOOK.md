# Security runbook — FreeTruckingAuthority.com

Operational procedures referenced by `docs/SECURITY-AUDIT.md`. Written so that
someone who did not do the audit can execute them at 2 a.m.

Project: `free-trucking-authority` · team `qptruckingteams` (`team_iBWaWpqLGiQI9WL2tEwUMOdR`)
Repo: `va-saul/Free-Trucking-Authority` · production branch `main`

---

## 1. Verify the live site after every deploy

Run from any machine with `curl` + `openssl` (no credentials needed):

```bash
HOST=www.freetruckingauthority.com

# a) Security headers — every one of these must appear
curl -sI "https://$HOST" | grep -iE \
  "strict-transport|content-security|x-content-type|x-frame|referrer-policy|permissions-policy"

# b) TLS version + post-quantum group
openssl s_client -connect "$HOST:443" -servername "$HOST" -tls1_3 \
  -groups X25519MLKEM768 </dev/null 2>/dev/null \
  | grep -E "Protocol|Group|Cipher|Verify return code"
# Expected: Protocol TLSv1.3, negotiated group X25519MLKEM768, Verify return code 0

# c) Full chain — flag any ECDSA P-256 CA key (Chrome/Edge distrust 2027-03-15)
openssl s_client -connect "$HOST:443" -servername "$HOST" -showcerts </dev/null 2>/dev/null \
  | awk '/BEGIN CERT/,/END CERT/' > /tmp/chain.pem
csplit -z -f /tmp/cert /tmp/chain.pem '/BEGIN CERT/' '{*}' >/dev/null 2>&1 || true
for f in /tmp/cert*; do
  openssl x509 -in "$f" -noout -subject -issuer \
    -text 2>/dev/null | grep -A1 "Public Key Algorithm" | head -2
done

# d) API should NOT be cacheable and must reject non-GET
curl -s -o /dev/null -w "%{http_code}\n" -X POST "https://$HOST/api/carrier?type=dot&id=1"   # expect 405
curl -sI "https://$HOST/api/carrier?type=dot&id=1" | grep -i "cache-control"                 # expect no-store

# e) Report a grade
#    https://www.ssllabs.com/ssltest/analyze.html?d=www.freetruckingauthority.com
#    https://securityheaders.com/?q=https://www.freetruckingauthority.com
```

If (a) fails → the `headers` block did not deploy: check that `vercel.json` is
valid (`node -e "JSON.parse(require('fs').readFileSync('vercel.json'))"`) and
that the deployment is the production alias, not a stale one.
If (b) downgrades to TLS 1.2 → open a Vercel support ticket; it is a platform
setting, not a repo setting.

---

## 2. Rotate every secret

There are exactly two secrets/knobs in this project. Neither is ever in Git.

### 2.1 `FMCSA_API_Key` (server-only, used by `/api/carrier`)

1. Get a new key from the FMCSA QCMobile developer portal.
2. Vercel → project `free-trucking-authority` → Settings → Environment Variables
   → `FMCSA_API_Key` → edit → paste → **Production** → save.
   CLI equivalent: `vercel env rm FMCSA_API_Key production && vercel env add FMCSA_API_Key production`
3. **Redeploy** (env changes do not apply to existing deployments) — a rebuild is
   required, a restart is not enough.
4. Verify: `curl -s "https://www.freetruckingauthority.com/api/carrier?type=dot&id=1234567"`
   returns data, not `503 Lookup is temporarily unavailable`.
5. Revoke the old key at FMCSA.

Note: the code accepts `FMCSA_API_KEY` **or** `FMCSA_API_Key`; the live project
uses the mixed-case name. Do not delete it without setting the upper-case one first.

### 2.2 `VITE_INQUIRY_ENDPOINT` (public, ships in the bundle)

Not a secret — treat anything here as public. It must be an `https://` URL on
`leadconnectorhq.com`, `msgsndr.com`, `gohighlevel.com` or `highlevel.com`, or the
form silently falls back to `mailto:` (`src/lib/hardening.ts`).

1. Change the webhook URL in HighLevel.
2. Update the env var (Production + Preview).
3. Redeploy, then submit one real test inquiry and confirm it lands in the CRM.
4. If you ever need to disable delivery in a hurry: delete the variable and
   redeploy — the form falls back to the visitor's mail client, which is safe.

### 2.3 IndexNow key

Public by design (search engines fetch it at `/<key>.txt`). If it must change,
update `scripts/indexnow-config.mjs`, rename the file in `public/`, rebuild, and
let the build's `--dry-run` validation confirm key ↔ file ↔ sitemap agree.

---

## 3. Certificate operations (100-day era from 2027-03-15)

Vercel issues and renews automatically. Your job is to **notice** problems:

- Alert: certificate expiring in **≤ 14 days** on any custom domain
  (`vercel certs` / dashboard Domains view, or an external uptime monitor).
- Alert: CT-log monitor for `freetruckingauthority.com` and `qptrucking.com`
  (crt.sh or a commercial monitor) — any issuance you did not request is an
  incident (§5).
- `openssl … -groups X25519MLKEM768` fails after a platform change → open a
  Vercel ticket; do **not** disable TLS 1.3.

---

## 4. Deploy / rollback

- Deploy: merge to `main` → Vercel builds → confirm §1 passes on the alias.
- Rollback: Vercel → Deployments → the last good production deployment →
  **Promote to Production**. This is instant and does not need a Git revert.
- Never "fix forward" a security regression during an active incident; promote
  the last known-good deployment first, then fix on a branch.

---

## 5. Incident response — who does what

| Situation | First move | Owner |
|---|---|---|
| Suspected XSS / defacement | Promote last good deployment; preserve logs; check CSP reports | Engineering lead |
| Chat widget behaving oddly / new host in DevTools | Remove the loader `<script>` from `index.html`, deploy; contact HighLevel | Engineering lead |
| Rogue certificate for either domain | CAA is the backstop; file with CA to revoke, notify Vercel + Porkbun, publish status note | Brandon Bennett |
| Secret leak (FMCSA key in a log/screenshot) | Rotate per §2.1, revoke old key, check API usage for abuse | Engineering lead |
| Lead-spam flood | Lower the rate guard in `api/carrier.ts` only if API abuse; for form spam set the CRM webhook to require the honeypot field | Engineering lead |
| Wildcard-parking phishing page reported | Screenshot, report to Porkbun abuse + hosting, then delete the wildcard record (§6) | Brandon Bennett |

External contacts to keep current: Vercel support, Porkbun support, the CA named
in the CAA record, HighLevel/LeadConnector support, FMCSA QCMobile portal.

---

## 6. DNS hygiene (one-time, then quarterly)

1. **Delete the wildcard A record** `*.qptrucking.com` at Porkbun. Unused names
   must return NXDOMAIN, not a parking page under the brand.
2. Create named subdomains only, deliberately.
3. **CAA** for both apexes: `0 issue "letsencrypt.org"` and/or whatever CA Vercel
   uses, plus `0 iodef "mailto:security@qptrucking.com"`.
4. Quarterly: walk every `*.vercel.app` alias, confirm none points at a deleted
   project (subdomain takeover).
5. Quarterly: re-run §1 incl. the P-256 chain check against the 2027-03-15 date.

---

## 7. Keeping the regression suite honest

```bash
npm ci
npm run build     # produces dist/ that the tests inspect
npm test          # tests/security.test.mjs — 19 checks
npm audit         # must print "found 0 vulnerabilities"
```

`tests/security.test.mjs` intentionally fails if someone:
- removes or weakens a security header,
- adds `unsafe-inline`/`unsafe-eval` to `script-src`,
- adds an executable inline script, an `on*=` handler, or a `javascript:` URL,
- adds a third-party script that is not accounted for,
- commits something that looks like a secret,
- un-pins a dependency or a CI action,
- publishes a source map, dotfile, or backup from `public/`.
