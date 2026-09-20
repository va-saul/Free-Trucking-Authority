// @vitest-environment jsdom
import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, waitFor, cleanup, act } from "@testing-library/react";
import App from "./App";

(globalThis as any).IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
window.scrollTo = vi.fn() as any;
(window as any).HashChangeEvent = (window as any).HashChangeEvent || Event;
Element.prototype.scrollIntoView = vi.fn();

const routes = [
  "/", "/info/dot-number", "/info/ucr", "/info/mcs-150", "/info/boc-3", "/info/clearinghouse", "/info/ca-number", "/info/safety-audit",
  "/usdot/apply", "/ucr/apply", "/mcs-150/apply", "/boc-3/apply", "/operating-authority", "/operating-authority/apply",
  "/ca-number/apply", "/clearinghouse/apply", "/safety-audit", "/safety-audit/apply", "/request", "/request/usdot-pin",
  "/status", "/admin", "/privacy", "/terms", "/nope",
];

const go = async (path: string) => {
  await act(async () => {
    window.location.hash = `#${path}`;
    window.dispatchEvent(new Event("hashchange"));
  });
};

beforeEach(() => {
  cleanup();
  window.location.hash = "";
});

describe("routes render", () => {
  for (const r of routes) {
    it(`renders ${r}`, async () => {
      const errors: string[] = [];
      const spy = vi.spyOn(console, "error").mockImplementation((...a) => errors.push(a.join(" ")));
      render(<App />);
      await go(r);
      await waitFor(() => expect(document.querySelector("main")!.textContent!.length).toBeGreaterThan(20), { timeout: 4000 });
      spy.mockRestore();
      const real = errors.filter((e) => !/act\(|not wrapped/.test(e));
      expect(real, real.join("\n")).toHaveLength(0);
    });
  }
});

describe("UCR form end-to-end", () => {
  it("validates, walks every step and submits", async () => {
    const fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
      if (String(url).startsWith("/api/carrier")) return { ok: false, status: 502, json: async () => ({ error: "unavailable" }) } as Response;
      if (String(url) === "/api/submissions") {
        const body = JSON.parse(String(init?.body));
        expect(body.service).toBe("ucr");
        expect(body.contact.email).toBe("jane@example.com");
        expect(body.consent).toBe(true);
        expect(body.summary["Bracket"]).toBe("3-5");
        return { ok: true, status: 201, json: async () => ({ reference: "UCR-TEST-123", createdAt: new Date().toISOString(), status: "received" }) } as Response;
      }
      throw new Error(`unexpected fetch ${url}`);
    });
    vi.stubGlobal("fetch", fetchMock);

    render(<App />);
    await go("/ucr/apply");
    await screen.findByText(/Find your carrier record/);

    // Step 1 validation blocks
    fireEvent.click(screen.getByRole("button", { name: /^Continue$/ }));
    expect(await screen.findByText(/Look up your USDOT number/)).toBeTruthy();

    // Lookup fails -> manual
    const dotInput = screen.getByPlaceholderText(/e\.g\. 3225684/);
    fireEvent.change(dotInput, { target: { value: "3225684" } });
    fireEvent.click(screen.getByRole("button", { name: /Look up/ }));
    fireEvent.click(await screen.findByText(/Continue and enter details manually/));

    const legal = await screen.findByLabelText(/Legal business name/);
    fireEvent.change(legal, { target: { value: "Test Freight LLC" } });
    fireEvent.change(screen.getByLabelText(/Base state/), { target: { value: "TX" } });
    fireEvent.click(screen.getByText("Motor carrier"));
    fireEvent.click(screen.getByRole("button", { name: /^Continue$/ }));

    // Step 2: fleet
    await screen.findByText(/Fleet size/);
    const num = document.querySelector('input[type="number"]') as HTMLInputElement;
    fireEvent.change(num, { target: { value: "4" } });
    expect(screen.getAllByText("3-5 vehicles").length).toBeGreaterThan(0);
    const noButtons = () => screen.getAllByRole("button", { name: "No" });
    fireEvent.click(noButtons()[0]); // intrastate-only? no
    fireEvent.click(screen.getAllByRole("button", { name: "Yes" })[1]); // renewal yes
    fireEvent.click(noButtons()[2]); // prior years no
    fireEvent.click(screen.getByRole("button", { name: /^Continue$/ }));

    // Step 3: contact
    await screen.findByText(/Your contact information/);
    fireEvent.click(screen.getByRole("button", { name: /^Continue$/ }));
    expect(await screen.findByText(/First name is required/)).toBeTruthy();
    fireEvent.change(screen.getByLabelText(/First name/), { target: { value: "Jane" } });
    fireEvent.change(screen.getByLabelText(/Last name/), { target: { value: "Doe" } });
    fireEvent.change(screen.getByLabelText(/Email address/), { target: { value: "jane@example.com" } });
    fireEvent.change(screen.getByLabelText(/Mobile phone/), { target: { value: "5551234567" } });
    expect((screen.getByLabelText(/Mobile phone/) as HTMLInputElement).value).toBe("(555) 123-4567");
    fireEvent.click(screen.getByRole("button", { name: /^Continue$/ }));

    // Step 4: review & consent
    await screen.findByText(/Review & submit/);
    fireEvent.click(screen.getByRole("button", { name: /Submit registration/ }));
    expect(await screen.findByText(/Please accept the certification/)).toBeTruthy();
    fireEvent.click(screen.getByRole("checkbox", { name: /I certify/ }));
    fireEvent.click(screen.getByRole("button", { name: /Submit registration/ }));

    expect(await screen.findByText("UCR-TEST-123")).toBeTruthy();
    expect(screen.getByText(/Request received/)).toBeTruthy();
    vi.unstubAllGlobals();
  });
});

describe("bottom navigation", () => {
  it("opens the services sheet and navigates", async () => {
    render(<App />);
    await go("/");
    const nav = screen.getByRole("navigation", { name: "Primary" });
    fireEvent.click(nav.querySelector('button[aria-label="Services"]')!);
    fireEvent.click(await screen.findByText("BOC-3 Process Agent"));
    await waitFor(() => expect(window.location.hash).toBe("#/info/boc-3"));
    expect(await screen.findByRole("heading", { level: 1, name: /BOC-3 Processing Agent/ })).toBeTruthy();
  });
});

describe("admin dashboard", () => {
  it("signs in, lists submissions and saves a status change", async () => {
    const rec = {
      reference: "UCR-TEST-1", service: "ucr", serviceLabel: "UCR Registration", status: "received",
      createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
      contact: { firstName: "Jane", lastName: "Doe", email: "jane@example.com", phone: "(555) 123-4567" },
      summary: { Bracket: "3-5" }, data: {},
    };
    const fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
      const auth = (init?.headers as any)?.Authorization;
      if (auth !== "Bearer secret") return { ok: false, status: 401, json: async () => ({ error: "Unauthorized" }) } as Response;
      if (String(url) === "/api/admin/submissions") return { ok: true, status: 200, json: async () => [rec] } as Response;
      if (String(url).startsWith("/api/admin/submissions/") && init?.method === "PATCH") {
        const body = JSON.parse(String(init.body));
        return { ok: true, status: 200, json: async () => ({ ...rec, ...body }) } as Response;
      }
      throw new Error(`unexpected ${url}`);
    });
    vi.stubGlobal("fetch", fetchMock);
    sessionStorage.clear();

    render(<App />);
    await go("/admin");
    await screen.findByText(/Team sign-in/);
    fireEvent.change(screen.getByLabelText(/Admin token/), { target: { value: "secret" } });
    fireEvent.click(screen.getByRole("button", { name: /Sign in/ }));

    fireEvent.click(await screen.findByText("UCR-TEST-1"));
    const statusSelect = (await screen.findAllByLabelText(/^Status/)).find((el) => el.tagName === "SELECT" && el.closest(".lg\\:grid-cols-2"))!;
    fireEvent.change(statusSelect, { target: { value: "filed" } });
    fireEvent.change(screen.getByLabelText(/Message to customer/), { target: { value: "Filed today." } });
    fireEvent.click(screen.getByRole("button", { name: /Save/ }));
    await screen.findByText("Saved");
    const patch = fetchMock.mock.calls.find((c) => (c[1] as RequestInit)?.method === "PATCH")!;
    expect(JSON.parse(String((patch[1] as RequestInit).body))).toMatchObject({ status: "filed", publicNotes: "Filed today." });
    expect(sessionStorage.getItem("fta.adminToken")).toBe("secret");
    vi.unstubAllGlobals();
  });
});
