import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  INDEXNOW_HOST,
  INDEXNOW_KEY,
  INDEXNOW_KEY_LOCATION,
} from "./indexnow-config.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sitemap = fs.readFileSync(path.join(ROOT, "public", "sitemap.xml"), "utf-8");

function decodeXml(value) {
  return value
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) =>
  decodeXml(match[1])
);

if (urlList.length === 0) {
  throw new Error("No page URLs found in public/sitemap.xml");
}

const invalidUrl = urlList.find((url) => new URL(url).host !== INDEXNOW_HOST);
if (invalidUrl) {
  throw new Error(`Sitemap URL does not match the IndexNow host: ${invalidUrl}`);
}

const expectedKeyLocation = `https://${INDEXNOW_HOST}/${INDEXNOW_KEY}.txt`;
if (INDEXNOW_KEY_LOCATION !== expectedKeyLocation) {
  throw new Error(
    `IndexNow keyLocation must be ${expectedKeyLocation}, received ${INDEXNOW_KEY_LOCATION}`
  );
}

const keyFile = path.join(ROOT, "public", `${INDEXNOW_KEY}.txt`);
if (!fs.existsSync(keyFile) || fs.readFileSync(keyFile, "utf-8").trim() !== INDEXNOW_KEY) {
  throw new Error(`IndexNow key file is missing or invalid: ${keyFile}`);
}

if (process.argv.includes("--dry-run")) {
  console.log(
    `IndexNow configuration valid: ${urlList.length} URLs, ${INDEXNOW_HOST}, ${INDEXNOW_KEY_LOCATION}`
  );
  process.exit(0);
}

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: INDEXNOW_HOST,
    key: INDEXNOW_KEY,
    keyLocation: INDEXNOW_KEY_LOCATION,
    urlList,
  }),
});

if (![200, 202].includes(response.status)) {
  throw new Error(
    `IndexNow submission failed with HTTP ${response.status}: ${await response.text()}`
  );
}

console.log(`IndexNow accepted ${urlList.length} URLs for ${INDEXNOW_HOST}.`);
