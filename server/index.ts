/**
 * Long-running server entry point (VPS / Docker / local `npm run dev:api`).
 * On Vercel, api/index.ts is used instead.
 */
import "dotenv/config";
import { app } from "./app.js";
import { storeName } from "./store.js";

const PORT = Number(process.env.PORT || 3001);
const HOST = process.env.HOST || "0.0.0.0";

app.listen(PORT, HOST, () => {
  console.log(`[api] listening on http://${HOST}:${PORT}`);
  console.log(`[api] submission store: ${storeName}`);
  if (!process.env.SMTP_HOST) console.log("[api] SMTP not configured – submissions are stored only, no e-mails sent.");
});
