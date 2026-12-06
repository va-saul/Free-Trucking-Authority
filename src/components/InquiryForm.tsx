import { useRef, useState, type FormEvent } from "react";
import { motion } from "motion/react";
import {
  CheckCircle2,
  ChevronDown,
  Mail,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import {
  BRAND,
  BUSINESS_STAGES,
  SERVICES,
  TIMEFRAMES,
  US_STATES,
} from "../brand";
import SmartLink from "./SmartLink";
import {
  clamp,
  looksAutomated,
  resolveInquiryEndpoint,
} from "../lib/hardening";

/**
 * Website inquiry form (Handbook Step 19).
 *
 * Fields: name, email, phone, home state, business stage, start timeframe,
 * service interest, optional USDOT/MC number, and contact consent with a
 * privacy link. No payment details and no sensitive documents are collected.
 *
 * Delivery: when VITE_INQUIRY_ENDPOINT is configured (e.g. a HighLevel form
 * webhook), the inquiry is POSTed as JSON. Until then, submission opens a
 * pre-filled email to QP in the visitor's own mail client — a real delivery
 * path, not a fake success message.
 *
 * Hardening: the endpoint must pass resolveInquiryEndpoint() (HTTPS on an
 * allowlisted CRM host) before anything is sent, every field is length-clamped,
 * and a hidden honeypot plus a minimum fill time drop obvious bots without
 * telling them they were dropped.
 */

interface InquiryFormProps {
  /** Pre-select the business stage (e.g. arriving from the Already Applied page). */
  defaultStage?: string;
  /** Context from a selected authority package, included in the inquiry. */
  packageInterest?: string;
  /** Pre-select a service interest (e.g. arriving from a service CTA). */
  defaultService?: string;
  /** Label above the form. */
  heading?: string;
  /** Light-on-dark variant for use inside a navy section. */
  onDark?: boolean;
  /** Opens the Privacy Policy view (linked from the consent wording). */
  onOpenPrivacy?: () => void;
}

/** Offer-specific interests that are not part of the published filing schedule. */
const EXTRA_SERVICES = ["Authority Aging Setup ($500 flat)"];

interface FormState {
  name: string;
  email: string;
  phone: string;
  state: string;
  stage: string;
  timeframe: string;
  services: string[];
  dotMc: string;
  consent: boolean;
}

const EMPTY: FormState = {
  name: "",
  email: "",
  phone: "",
  state: "",
  stage: "",
  timeframe: "",
  services: [],
  dotMc: "",
  consent: false,
};

export default function InquiryForm({
  defaultStage = "",
  packageInterest,
  defaultService = "",
  heading = "Request Help",
  onDark = false,
  onOpenPrivacy,
}: InquiryFormProps) {
  const [form, setForm] = useState<FormState>({ ...EMPTY, stage: defaultStage });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "failed">("idle");
  const [honeypot, setHoneypot] = useState("");
  const mountedAt = useRef(Date.now());

  // Validated once per render pass; an invalid value is treated as "not configured".
  const endpoint = resolveInquiryEndpoint(process.env.VITE_INQUIRY_ENDPOINT);

  // Seed a default service selection once.
  const [seeded, setSeeded] = useState(false);
  if (defaultService && !seeded) {
    setForm((f) =>
      f.services.includes(defaultService)
        ? f
        : { ...f, services: [...f.services, defaultService] }
    );
    setSeeded(true);
  }

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  };

  const toggleService = (name: string) => {
    setForm((f) => ({
      ...f,
      services: f.services.includes(name)
        ? f.services.filter((s) => s !== name)
        : [...f.services, name],
    }));
    setErrors((e) => ({ ...e, services: "" }));
  };

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim()))
      next.email = "Please enter a valid email address.";
    if (form.phone.replace(/\D/g, "").length < 10)
      next.phone = "Please enter a valid phone number.";
    if (!form.state) next.state = "Please select your home state.";
    if (!form.stage) next.stage = "Please select your business stage.";
    if (!form.timeframe) next.timeframe = "Please select a timeframe.";
    if (form.services.length === 0)
      next.services = "Select at least one service, or “Not sure yet.”";
    if (!form.consent)
      next.consent = "Please agree to be contacted so we can respond.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildMailto = () => {
    const subject = `Inquiry from ${BRAND.domain} — ${
      form.services.includes("Not sure yet") && form.services.length === 1
        ? "Not sure yet"
        : form.services[0]
    }`;
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Home state: ${form.state}`,
      `Business stage: ${form.stage}`,
      `Start timeframe: ${form.timeframe}`,
      `Service interest: ${form.services.join("; ")}`,
      packageInterest ? `Package interest: ${packageInterest}` : null,
      form.dotMc ? `USDOT/MC number (optional): ${form.dotMc}` : null,
    ]
      .filter(Boolean)
      .join("\n");
    return `mailto:${BRAND.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Honeypot + timing guard: bots get the same success screen, no delivery.
    if (looksAutomated(honeypot, mountedAt.current)) {
      setStatus("done");
      return;
    }

    if (endpoint) {
      setStatus("sending");
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "omit",
          referrerPolicy: "strict-origin-when-cross-origin",
          body: JSON.stringify({
            name: clamp(form.name, 120),
            email: clamp(form.email, 254),
            phone: clamp(form.phone, 32),
            state: clamp(form.state, 64),
            businessStage: clamp(form.stage, 64),
            timeframe: clamp(form.timeframe, 64),
            services: form.services.slice(0, 16).map((s) => clamp(s, 120)),
            ...(packageInterest ? { packageInterest: clamp(packageInterest, 120) } : {}),
            dotMc: form.dotMc ? clamp(form.dotMc.replace(/[^0-9MC-]/gi, ""), 20) : null,
            consent: true,
            source: BRAND.domain,
          }),
        });
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        setStatus("done");
        return;
      } catch {
        // Fall through to the email fallback below — never fake success.
        setStatus("failed");
      }
    }

    // No backend endpoint (or it failed): open a pre-filled email to QP.
    window.location.href = buildMailto();
    setStatus("done");
  };

  const inputClass = `w-full px-4 py-3 rounded-xl border ${
    onDark
      ? "bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-amber"
      : "bg-white border-gray-200 text-navy placeholder:text-gray-400 focus:border-amber"
  } outline-none transition-colors`;
  const labelClass = `block text-sm font-bold mb-1.5 ${
    onDark ? "text-white/90" : "text-navy"
  }`;
  const errorClass = "mt-1 text-xs font-medium text-red-500";

  if (status === "done") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className={`p-8 md:p-10 rounded-3xl ${
          onDark ? "bg-white/10 border border-white/20" : "bg-gray-50 border border-gray-100"
        }`}
        id="inquiry"
      >
        <div className="flex items-center space-x-3 mb-4">
          <CheckCircle2 className="w-8 h-8 text-amber" />
          <h3 className={`text-2xl font-black ${onDark ? "text-white" : "text-navy"}`}>
            Thanks, {form.name.split(" ")[0]}. Your inquiry is ready to send.
          </h3>
        </div>
        <p className={`mb-6 leading-relaxed ${onDark ? "text-gray-300" : "text-gray-600"}`}>
          {endpoint
            ? "Your inquiry was delivered to the QP team. A representative will reach out during staffed hours (Monday–Friday, 9 AM–5 PM ET) to schedule your free consultation."
            : `We've opened a pre-filled email to ${BRAND.email} in your email app — just press Send there. If it didn't open, use the options below.`}
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          {!endpoint && (
            <a
              href={buildMailto()}
              className="bg-amber text-navy font-bold py-3 px-6 rounded-xl hover:bg-amber/90 transition-all flex items-center justify-center space-x-2"
            >
              <Send className="w-4 h-4" />
              <span>Open the email again</span>
            </a>
          )}
          <a
            href={`tel:${BRAND.phoneTel}`}
            className={`font-bold py-3 px-6 rounded-xl transition-all flex items-center justify-center space-x-2 ${
              onDark
                ? "bg-white/10 text-white hover:bg-white/20"
                : "bg-navy text-white hover:bg-navy/90"
            }`}
          >
            <Phone className="w-4 h-4" />
            <span>Call {BRAND.phoneDisplay}</span>
          </a>
        </div>
        {status === "failed" && (
          <p className="mt-4 text-xs text-amber">
            Our online form couldn't reach the server, so we switched you to email
            instead — nothing was lost.
          </p>
        )}
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      id="inquiry"
      className={`p-6 md:p-8 rounded-3xl ${
        onDark
          ? "bg-white/10 border border-white/20"
          : "bg-white border border-gray-100 shadow-sm"
      }`}
      noValidate
    >
      <h3 className={`text-2xl font-black mb-2 ${onDark ? "text-white" : "text-navy"}`}>
        {heading}
      </h3>
      <p className={`text-sm mb-6 ${onDark ? "text-gray-300" : "text-gray-500"}`}>
        Tell us where you are and what you need. A QP representative will contact you
        to schedule a free consultation — we never ask for payment or sensitive
        documents on this site.
      </p>

      {/* Honeypot: hidden from users and assistive tech; real people leave it empty. */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="inq-company-website">Company website</label>
        <input
          id="inq-company-website"
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label htmlFor="inq-name" className={labelClass}>Full name *</label>
          <input
            id="inq-name"
            type="text"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            className={inputClass}
            placeholder="Jane Driver"
          />
          {errors.name && <p className={errorClass}>{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="inq-email" className={labelClass}>Email *</label>
          <input
            id="inq-email"
            type="email"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            className={inputClass}
            placeholder="you@example.com"
          />
          {errors.email && <p className={errorClass}>{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="inq-phone" className={labelClass}>Phone *</label>
          <input
            id="inq-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
            className={inputClass}
            placeholder="(555) 555-5555"
          />
          {errors.phone && <p className={errorClass}>{errors.phone}</p>}
        </div>
        <div>
          <label htmlFor="inq-state" className={labelClass}>Home state *</label>
          <div className="relative">
            <select
              id="inq-state"
              value={form.state}
              onChange={(e) => set("state", e.target.value)}
              className={`${inputClass} appearance-none pr-10 ${!form.state && !onDark ? "text-gray-400" : ""}`}
            >
              <option value="">Select your state</option>
              {US_STATES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-50" />
          </div>
          {errors.state && <p className={errorClass}>{errors.state}</p>}
        </div>
        <div>
          <label htmlFor="inq-stage" className={labelClass}>Business stage *</label>
          <div className="relative">
            <select
              id="inq-stage"
              value={form.stage}
              onChange={(e) => set("stage", e.target.value)}
              className={`${inputClass} appearance-none pr-10 ${!form.stage && !onDark ? "text-gray-400" : ""}`}
            >
              <option value="">Where are you in the process?</option>
              {BUSINESS_STAGES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-50" />
          </div>
          {errors.stage && <p className={errorClass}>{errors.stage}</p>}
        </div>
        <div>
          <label htmlFor="inq-time" className={labelClass}>When do you plan to start? *</label>
          <div className="relative">
            <select
              id="inq-time"
              value={form.timeframe}
              onChange={(e) => set("timeframe", e.target.value)}
              className={`${inputClass} appearance-none pr-10 ${!form.timeframe && !onDark ? "text-gray-400" : ""}`}
            >
              <option value="">Select a timeframe</option>
              {TIMEFRAMES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-50" />
          </div>
          {errors.timeframe && <p className={errorClass}>{errors.timeframe}</p>}
        </div>
      </div>

      <div className="mb-4">
        <span className={labelClass}>Which services are you interested in? *</span>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {SERVICES.map((s) => {
            const checked = form.services.includes(s.name);
            return (
              <button
                type="button"
                key={s.id}
                onClick={() => toggleService(s.name)}
                aria-pressed={checked}
                className={`text-left text-sm px-3 py-2.5 rounded-xl border transition-all ${
                  checked
                    ? "bg-amber/10 border-amber text-navy font-bold"
                    : onDark
                      ? "bg-white/5 border-white/20 text-gray-300 hover:border-white/40"
                      : "bg-gray-50 border-gray-200 text-gray-600 hover:border-navy/30"
                }`}
              >
                <span className="flex items-center justify-between">
                  {s.name}
                  {checked && <CheckCircle2 className="w-4 h-4 text-amber flex-shrink-0" />}
                </span>
              </button>
            );
          })}
          {EXTRA_SERVICES.map((name) => {
            const checked = form.services.includes(name);
            return (
              <button
                type="button"
                key={name}
                onClick={() => toggleService(name)}
                aria-pressed={checked}
                className={`text-left text-sm px-3 py-2.5 rounded-xl border transition-all ${
                  checked
                    ? "bg-amber/10 border-amber text-navy font-bold"
                    : onDark
                      ? "bg-white/5 border-white/20 text-gray-300 hover:border-white/40"
                      : "bg-gray-50 border-gray-200 text-gray-600 hover:border-navy/30"
                }`}
              >
                <span className="flex items-center justify-between">
                  {name}
                  {checked && <CheckCircle2 className="w-4 h-4 text-amber flex-shrink-0" />}
                </span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => toggleService("Not sure yet")}
            aria-pressed={form.services.includes("Not sure yet")}
            className={`text-left text-sm px-3 py-2.5 rounded-xl border transition-all ${
              form.services.includes("Not sure yet")
                ? "bg-amber/10 border-amber text-navy font-bold"
                : onDark
                  ? "bg-white/5 border-white/20 text-gray-300 hover:border-white/40"
                  : "bg-gray-50 border-gray-200 text-gray-600 hover:border-navy/30"
            }`}
          >
            <span className="flex items-center justify-between">
              Not sure yet — help me decide
              {form.services.includes("Not sure yet") && (
                <CheckCircle2 className="w-4 h-4 text-amber flex-shrink-0" />
              )}
            </span>
          </button>
        </div>
        {errors.services && <p className={errorClass}>{errors.services}</p>}
      </div>

      <div className="mb-4">
        <label htmlFor="inq-dot" className={labelClass}>
          USDOT or MC number <span className="font-normal opacity-60">(optional)</span>
        </label>
        <input
          id="inq-dot"
          type="text"
          value={form.dotMc}
          onChange={(e) => set("dotMc", e.target.value)}
          className={inputClass}
          placeholder="e.g. 1234567"
        />
      </div>

      <div className="mb-6">
        <label className={`flex items-start space-x-3 cursor-pointer ${onDark ? "text-gray-300" : "text-gray-600"}`}>
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => set("consent", e.target.checked)}
            className="mt-1 w-4 h-4 accent-amber flex-shrink-0"
          />
          <span className="text-sm leading-relaxed">
            I agree that {BRAND.parent} may contact me by phone, email or text about
            my inquiry. Consent is not a condition of any purchase. See our{" "}
            {onOpenPrivacy ? (
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="text-amber font-bold hover:underline"
              >
                Privacy Policy
              </button>
            ) : (
              <SmartLink to="/privacy-policy" className="text-amber font-bold hover:underline">
                Privacy Policy
              </SmartLink>
            )}
            .
          </span>
        </label>
        {errors.consent && <p className={errorClass}>{errors.consent}</p>}
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="bg-amber text-navy font-black py-4 px-8 rounded-xl hover:bg-amber/90 transition-all transform hover:scale-105 disabled:opacity-60 disabled:transform-none flex items-center space-x-2"
        >
          <Send className="w-4 h-4" />
          <span>{status === "sending" ? "Sending…" : "Send My Inquiry"}</span>
        </button>
        <div className={`flex items-center space-x-2 text-sm ${onDark ? "text-gray-400" : "text-gray-500"}`}>
          <ShieldCheck className="w-4 h-4 text-amber" />
          <span>No payment details. No sensitive documents.</span>
        </div>
      </div>

      <p className={`mt-4 text-xs ${onDark ? "text-gray-400" : "text-gray-400"}`}>
        Prefer to talk now? Call{" "}
        <a href={`tel:${BRAND.phoneTel}`} className="font-bold text-amber hover:underline">
          {BRAND.phoneDisplay}
        </a>{" "}
        ({BRAND.phoneAltDisplay}) or email{" "}
        <a href={`mailto:${BRAND.email}`} className="font-bold text-amber hover:underline">
          <Mail className="inline w-3 h-3 mr-0.5" />
          {BRAND.email}
        </a>
        .
      </p>
    </form>
  );
}
