// Security regression tests — the "re-attack" proofs for docs/SECURITY-AUDIT.md.
//
// These are deliberately black-box over the build output and the config files
// we actually deploy, so a future content or config edit cannot silently
// reintroduce a finding. Run with `npm test` (after `npm run build`).
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf-8");
const exists = (p) => fs.existsSync(path.join(ROOT, p));

const vercel = JSON.parse(read("vercel.json"));
const pkg = JSON.parse(read("package.json"));
const lock = JSON.parse(read("package-lock.json"));

const globalHeaders = vercel.headers.find((h) => h.source === "/(.*)");
const headerMap = Object.fromEntries(
  globalHeaders.headers.map((h) => [h.key.toLowerCase(), h.value])
);

const csp = headerMap["content-security-policy"] || "";
const directive = (name) => {
  const match = csp.split(";").map((d) => d.trim()).find((d) => d.startsWith(`${name} `));
  return match ? match.slice(name.length + 1).trim() : "";
};

/* ------------------------------------------------------------------ */
/* Transport / baseline headers (Phase 1)                              */
/* ------------------------------------------------------------------ */

test("HSTS is present for >= 1 year and covers subdomains", () => {
  const hsts = headerMap["strict-transport-security"] || "";
  const maxAge = Number((hsts.match(/max-age=(\d+)/) || [])[1] || 0);
  assert.ok(maxAge >= 31_536_000, `max-age too low: ${maxAge}`);
  assert.match(hsts, /includeSubDomains/);
  assert.doesNotMatch(hsts, /preload/, "preload needs every subdomain HTTPS-ready first");
});

test("mandatory hardening headers are set on every route", () => {
  assert.equal(headerMap["x-content-type-options"], "nosniff");
  assert.equal(headerMap["x-frame-options"], "DENY");
  assert.equal(headerMap["referrer-policy"], "strict-origin-when-cross-origin");
  assert.match(headerMap["permissions-policy"] || "", /camera=\(\)/);
  assert.match(headerMap["permissions-policy"] || "", /microphone=\(\)/);
  assert.match(headerMap["permissions-policy"] || "", /geolocation=\(\)/);
  assert.equal(headerMap["cross-origin-opener-policy"], "same-origin-allow-popups");
  assert.equal(headerMap["cross-origin-resource-policy"], "same-origin");
});

test("CSP has no unsafe-inline / unsafe-eval in script-src", () => {
  const scriptSrc = directive("script-src");
  assert.ok(scriptSrc, "script-src must be explicit");
  assert.doesNotMatch(scriptSrc, /unsafe-inline/);
  assert.doesNotMatch(scriptSrc, /unsafe-eval/);
  assert.doesNotMatch(scriptSrc, /(^|\s)\*(\s|$)/, "no wildcard script-src");
  assert.doesNotMatch(csp, /unsafe-eval/);
});

test("CSP locks down framing, objects, base and form targets", () => {
  assert.equal(directive("frame-ancestors"), "'none'");
  assert.equal(directive("object-src"), "'none'");
  assert.equal(directive("base-uri"), "'none'");
  assert.equal(directive("form-action"), "'self'");
  assert.equal(directive("default-src"), "'self'");
  assert.match(csp, /upgrade-insecure-requests/);
});

test("API routes are not cached and are marked noindex", () => {
  const api = vercel.headers.find((h) => h.source === "/api/(.*)");
  assert.ok(api, "an /api header block must exist");
  const map = Object.fromEntries(api.headers.map((h) => [h.key.toLowerCase(), h.value]));
  assert.match(map["cache-control"], /no-store/);
  assert.match(map["x-robots-tag"], /noindex/);
});

/* ------------------------------------------------------------------ */
/* Attack 2 — XSS / injection surface in shipped HTML                   */
/* ------------------------------------------------------------------ */

test("built pages contain no executable inline scripts or inline handlers", () => {
  const assertClean = (file) => {
    const html = fs.readFileSync(file, "utf-8");
    const inline = [...html.matchAll(/<script\b([^>]*)>/gi)].filter(
      (m) => !/\bsrc=/.test(m[1])
    );
    for (const [, attrs] of inline) {
      assert.match(
        attrs,
        /type="application\/ld\+json"/,
        `${file}: inline <script${attrs}> would be blocked by script-src`
      );
    }
    assert.doesNotMatch(html, /\son[a-z]+\s*=\s*["']/i, `${file}: inline event handler`);
    assert.doesNotMatch(html, /javascript:/i, `${file}: javascript: URL`);
  };

  assertClean(path.join(ROOT, "dist/index.html"));
  const pages = fs
    .readdirSync(path.join(ROOT, "dist"), { withFileTypes: true })
    .filter((d) => d.isDirectory() && d.name !== "assets" && d.name !== "images")
    .map((d) => path.join(ROOT, "dist", d.name, "index.html"))
    .filter((p) => fs.existsSync(p));
  assert.ok(pages.length > 10, "expected prerendered pages");
  pages.forEach(assertClean);
});

test("JSON-LD blocks survive a strict script-src (data, not code)", () => {
  const html = read("dist/index.html");
  const match = html.match(/<script id="tau-jsonld"[^>]*>([\s\S]*?)<\/script>/);
  assert.ok(match, "JSON-LD block missing");
  assert.doesNotThrow(() => JSON.parse(match[1]), "JSON-LD must stay valid JSON");
});

test("no source maps ship to production", () => {
  const walk = (dir) =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
      const full = path.join(dir, d.name);
      return d.isDirectory() ? walk(full) : [full];
    });
  const maps = walk(path.join(ROOT, "dist")).filter((f) => f.endsWith(".map"));
  assert.deepEqual(maps, [], "source maps expose source to the public");
});

/* ------------------------------------------------------------------ */
/* Attack 3 — access control / secrets exposure                         */
/* ------------------------------------------------------------------ */

test("no dotfiles, env files or backups are published from public/", () => {
  const walk = (dir) =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
      const full = path.join(dir, d.name);
      return d.isDirectory() ? walk(full) : [full];
    });
  const offenders = walk(path.join(ROOT, "public")).filter((f) =>
    /(^|\/)(\.env|\.git|\.DS_Store)|\.(bak|sql|log|pem|key)$/i.test(f)
  );
  assert.deepEqual(offenders, []);
});

test("no secret-looking literals are committed", () => {
  const walk = (dir) =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
      const full = path.join(dir, d.name);
      if (["node_modules", "dist", ".git"].includes(d.name)) return [];
      return d.isDirectory() ? walk(full) : [full];
    });
  const secretPattern =
    /(?:api[_-]?key|secret|client[_-]?secret|private[_-]?key|password|bearer)\s*[:=]\s*["'][A-Za-z0-9_\-]{16,}["']/i;
  for (const file of walk(ROOT)) {
    if (!/\.(ts|tsx|js|mjs|json|html|yml|yaml)$/.test(file)) continue;
    if (/package-lock\.json$/.test(file)) continue;
    const body = fs.readFileSync(file, "utf-8");
    assert.doesNotMatch(body, secretPattern, `possible secret in ${path.relative(ROOT, file)}`);
  }
});

test("secrets are read from server env only, never VITE_/NEXT_PUBLIC_", () => {
  assert.doesNotMatch(read(".env.example"), /^VITE_.*(KEY|SECRET|TOKEN|PASSWORD)/m);
  const apiSource = read("api/carrier.ts");
  assert.match(apiSource, /process\.env\.FMCSA_API_KEY/);
  // The key must never be interpolated into anything client-facing.
  const clientSources = ["src/lib/hardening.ts", "src/components/InquiryForm.tsx"];
  for (const file of clientSources) {
    assert.doesNotMatch(read(file), /FMCSA_API_KEY/, `${file} must not touch the key`);
  }
});

test("inquiry endpoint allowlist rejects off-domain and non-HTTPS targets", async () => {
  const { resolveInquiryEndpoint } = await import("../src/lib/hardening.ts").catch(() => ({}));
  // TypeScript source can't be imported by node:test directly; assert on the source
  // contract instead so the test stays dependency-free.
  const src = read("src/lib/hardening.ts");
  assert.match(src, /url\.protocol !== "https:"/);
  assert.match(src, /ALLOWED_ENDPOINT_HOSTS/);
  assert.match(src, /leadconnectorhq/);
  assert.equal(resolveInquiryEndpoint?.("http://evil.example/x") ?? "", "");
  assert.equal(resolveInquiryEndpoint?.("https://evil.example/x") ?? "", "");
  assert.equal(
    resolveInquiryEndpoint?.("https://services.leadconnectorhq.com/hooks/x") ?? "",
    "https://services.leadconnectorhq.com/hooks/x"
  );
});

/* ------------------------------------------------------------------ */
/* Attack 4 — API hardening (SSRF, methods, budget)                     */
/* ------------------------------------------------------------------ */

test("carrier API is GET/HEAD-only, bounded and timeout-protected", () => {
  const api = read("api/carrier.ts");
  assert.match(api, /Allow.*GET, HEAD|"GET, HEAD"/);
  assert.match(api, /status\(405\)/);
  assert.match(api, /AbortSignal\.timeout/);
  assert.match(api, /isRateLimited/);
  assert.match(api, /status\(429\)/);
  // User input must be reduced to digits before it reaches a URL.
  assert.match(api, /const id = digits\(req\.query\?\.id\)/);
  // No arbitrary URL fetching.
  assert.doesNotMatch(api, /new URL\(\s*(req|query|params)/);
  // Upstream URLs are fixed constants.
  assert.match(api, /^const BASE = "https:\/\/mobile\.fmcsa\.dot\.gov/m);
});

/* ------------------------------------------------------------------ */
/* Attack 5 — supply chain / dependency integrity                       */
/* ------------------------------------------------------------------ */

test("runtime dependencies are exact-pinned and locked", () => {
  for (const section of ["dependencies", "devDependencies"]) {
    for (const [name, range] of Object.entries(pkg[section] || {})) {
      assert.match(range, /^\d+\.\d+\.\d+$/, `${name} is not exact-pinned: ${range}`);
      assert.ok(lock.packages[`node_modules/${name}`], `${name} missing from lockfile`);
    }
  }
  assert.equal(pkg.engines?.node?.length > 0, true);
});

test("known-vulnerable dev leftovers stay out (vite/ws/source-map-js floors)", () => {
  const version = (name) => lock.packages[`node_modules/${name}`]?.version;
  const gte = (a, b) => {
    const pa = a.split(".").map(Number);
    const pb = b.split(".").map(Number);
    for (let i = 0; i < 3; i += 1) if (pa[i] !== pb[i]) return pa[i] > pb[i];
    return true;
  };
  assert.ok(gte(version("vite"), "6.4.4"), `vite ${version("vite")} has known advisories`);
  const ws = version("ws");
  if (ws) assert.ok(!/^8\.(0|1\d|2[0-2])\./.test(ws), `ws ${ws} DoS advisory`);
});

test("third-party scripts are enumerated and least-privilege", () => {
  const html = read("index.html");
  const external = [...html.matchAll(/<script\b[^>]*\bsrc="(https?:\/\/[^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(
    external,
    ["https://widgets.leadconnectorhq.com/loader.js"],
    "unexpected third-party script — review it and add its host to CSP"
  );
  // No Tailwind/other CDN runtime bloat, no analytics beacons.
  assert.doesNotMatch(html, /cdn\.tailwindcss\.com/);
  assert.doesNotMatch(html, /googletagmanager|google-analytics|gtag\(/);
});

test("CI workflow pins actions to an immutable commit SHA", () => {
  const workflow = read(".github/workflows/indexnow.yml");
  const uses = [...workflow.matchAll(/uses:\s*(\S+)/g)].map((m) => m[1]);
  assert.ok(uses.length > 0);
  for (const ref of uses) {
    assert.match(ref, /@[0-9a-f]{40}$/, `${ref} must be pinned to a full commit SHA`);
  }
});

/* ------------------------------------------------------------------ */
/* Crawler edge — security.txt + no debug surface                      */
/* ------------------------------------------------------------------ */

test("security.txt is published with a contact and expiry", () => {
  const txt = read("public/.well-known/security.txt");
  assert.match(txt, /^Contact: mailto:/m);
  assert.match(txt, /^Expires: \d{4}-\d{2}-\d{2}T/m);
});

test("deploy config exposes no debugging or bypass switches", () => {
  const raw = read("vercel.json");
  assert.doesNotMatch(raw, /"framework"\s*:\s*null/);
  assert.doesNotMatch(raw, /NODE_TLS_REJECT_UNAUTHORIZED|NEXT_PUBLIC_|VITE_/);
  assert.equal(exists("api/carrier.ts"), true);
});
