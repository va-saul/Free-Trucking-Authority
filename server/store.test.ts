// @vitest-environment node
import { describe, it, expect, vi, beforeEach } from "vitest";

/** In-memory stand-in for @upstash/redis so the serverless backend is exercised offline. */
const mem = new Map<string, unknown>();
const zsets = new Map<string, { score: number; member: string }[]>();
vi.mock("@upstash/redis", () => ({
  Redis: class {
    constructor(public opts: { url: string; token: string }) {}
    async set(k: string, v: unknown) { mem.set(k, JSON.parse(JSON.stringify(v))); return "OK"; }
    async get(k: string) { return mem.get(k) ?? null; }
    async mget(...ks: string[]) { return ks.map((k) => mem.get(k) ?? null); }
    async zadd(k: string, e: { score: number; member: string }) { zsets.set(k, [...(zsets.get(k) || []), e]); return 1; }
    async zrange(k: string) { return [...(zsets.get(k) || [])].sort((a, b) => a.score - b.score).map((e) => e.member); }
  },
}));

const input = {
  service: "ucr", serviceLabel: "UCR Registration",
  contact: { firstName: "Jane", lastName: "Doe", email: "jane@example.com", phone: "(555) 123-4567" },
  data: { fleet: 4 }, summary: { Bracket: "3-5" }, consent: true,
};

describe("submission store", () => {
  beforeEach(() => { vi.resetModules(); mem.clear(); zsets.clear(); });

  it("uses Upstash Redis when REST credentials are present", async () => {
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://example.upstash.io");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "t");
    const store = await import("./store.js");
    expect(store.storeName).toBe("upstash-redis");

    const rec = await store.saveSubmission(input);
    expect(rec.reference).toMatch(/^UCR-\d{6}-[0-9A-F]{6}$/);
    expect(await store.findSubmission(rec.reference.toLowerCase())).toMatchObject({ status: "received" });

    const second = await store.saveSubmission({ ...input, service: "boc-3" });
    const list = await store.listSubmissions();
    expect(list.map((r) => r.reference)).toEqual([second.reference, rec.reference]); // newest first

    const upd = await store.updateSubmission(rec.reference, { status: "filed", publicNotes: "Done", internalNotes: "x" });
    expect(upd?.status).toBe("filed");
    expect((await store.findSubmission(rec.reference))?.publicNotes).toBe("Done");
    expect(await store.updateSubmission("NOPE", { status: "filed" })).toBeUndefined();
    vi.unstubAllEnvs();
  });

  it("refuses to silently drop data on Vercel without a database", async () => {
    vi.stubEnv("VERCEL", "1");
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "");
    vi.stubEnv("KV_REST_API_URL", "");
    const store = await import("./store.js");
    expect(store.storeName).toBe("unconfigured");
    await expect(store.saveSubmission(input)).rejects.toThrow(/Upstash/);
    vi.unstubAllEnvs();
  });

  it("falls back to the JSON file locally", async () => {
    vi.stubEnv("VERCEL", "");
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "");
    vi.stubEnv("KV_REST_API_URL", "");
    vi.stubEnv("DATA_DIR", `/tmp/fta-test-${process.pid}-${Date.now()}`);
    const store = await import("./store.js");
    expect(store.storeName).toMatch(/^file:/);
    const rec = await store.saveSubmission(input);
    expect((await store.listSubmissions())[0].reference).toBe(rec.reference);
    vi.unstubAllEnvs();
  });
});
