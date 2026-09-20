import { ReactNode, useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Search, AlertCircle, CheckCircle2, User, Mail, Phone, Building2, Copy, Check, Home, Loader2, ShieldCheck } from "lucide-react";
import { StepProgress, TextInput, Checkbox, InfoNote, ReviewGroup, ReviewRow } from "./Form";
import { lookupCarrier, CarrierData, LookupUnavailableError } from "../../services/dotService";
import { ContactInfo, formatPhone, SubmissionResult, STATUS_LABELS } from "../../services/submissionService";
import { site } from "../../config/site";
import { navigate } from "../../lib/router";

/* ------------------------------------------------------------------ */
/*  Page wrapper                                                       */
/* ------------------------------------------------------------------ */
export function FormPage({
  title, subtitle, steps, step, onExit, children, badge, aside,
}: {
  title: string; subtitle?: string; steps: string[]; step: number; onExit: () => void; children: ReactNode; badge?: string; aside?: ReactNode;
}) {
  return (
    <div className="max-w-6xl mx-auto px-4 py-6 sm:py-10">
      <button onClick={onExit} className="flex items-center text-navy/60 hover:text-navy mb-5 font-bold transition-colors text-sm">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back
      </button>

      <div className="mb-6">
        {badge && <span className="inline-block text-[11px] font-black uppercase tracking-widest bg-amber/15 text-amber px-3 py-1 rounded-full mb-3">{badge}</span>}
        <h1 className="text-2xl sm:text-4xl font-black text-navy">{title}</h1>
        {subtitle && <p className="text-gray-500 mt-2 text-sm sm:text-base max-w-2xl">{subtitle}</p>}
      </div>

      <div className={`grid grid-cols-1 ${aside ? "lg:grid-cols-12" : ""} gap-6 items-start`}>
        <div className={aside ? "lg:col-span-8" : ""}>
          <div className="bg-white rounded-3xl shadow-xl shadow-navy/5 border border-gray-100 overflow-hidden">
            <StepProgress steps={steps} current={step} />
            <div className="p-5 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div key={step} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.2 }}>
                  {children}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
        {aside && <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">{aside}</div>}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Carrier lookup block                                               */
/* ------------------------------------------------------------------ */
export function CarrierLookup({
  value, onChange, onFound, allowMc = true, label = "Enter your USDOT number", initialType = "dot", autoRun,
}: {
  value: string; onChange: (v: string) => void; onFound: (data: CarrierData | null, manual: boolean) => void; allowMc?: boolean; label?: string; initialType?: "dot" | "mc"; autoRun?: boolean;
}) {
  const [type, setType] = useState<"dot" | "mc">(initialType);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [unavailable, setUnavailable] = useState(false);

  const run = async () => {
    if (!value.replace(/\D/g, "")) {
      setError(`Enter a ${type === "dot" ? "USDOT" : "MC"} number`);
      return;
    }
    setLoading(true);
    setError("");
    setUnavailable(false);
    try {
      const data = await lookupCarrier(value, type);
      onFound(data, false);
    } catch (e: any) {
      if (e instanceof LookupUnavailableError) setUnavailable(true);
      setError(e.message || "Carrier not found");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (autoRun && value) run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoRun]);

  return (
    <div className="space-y-3">
      {allowMc && (
        <div className="flex p-1 bg-gray-100 rounded-xl w-full sm:w-64">
          {(["dot", "mc"] as const).map((t) => (
            <button key={t} type="button" onClick={() => setType(t)} className={`flex-1 py-2 rounded-lg font-bold text-sm transition-all ${type === t ? "bg-white text-navy shadow-sm" : "text-gray-500"}`}>
              {t === "dot" ? "USDOT #" : "MC #"}
            </button>
          ))}
        </div>
      )}
      <label className="block text-sm font-bold text-navy">{label}</label>
      <div className="flex gap-2">
        <input
          type="text"
          inputMode="numeric"
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/[^\d]/g, "").slice(0, 8))}
          onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), run())}
          placeholder={type === "dot" ? "e.g. 3225684" : "e.g. 1029384"}
          className="flex-1 min-w-0 p-3 sm:p-4 rounded-xl border-2 border-gray-200 focus:border-amber outline-none font-bold text-lg"
        />
        <button type="button" onClick={run} disabled={loading} className="bg-navy text-white px-4 sm:px-6 rounded-xl font-bold hover:bg-navy/90 disabled:opacity-50 flex items-center gap-2">
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
          <span className="hidden sm:inline">Look up</span>
        </button>
      </div>
      {error && (
        <div className={`p-3 rounded-xl text-sm flex items-start gap-2 ${unavailable ? "bg-amber/10 text-navy" : "bg-red-50 text-red-700"}`}>
          <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <div>
            <p>{error}</p>
            <button type="button" onClick={() => onFound(null, true)} className="font-bold underline mt-1">
              Continue and enter details manually →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Carrier snapshot card (sidebar)                                    */
/* ------------------------------------------------------------------ */
export function CarrierCard({ data, dot }: { data: CarrierData | null; dot?: string }) {
  if (!data) {
    return (
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm text-center">
        <div className="w-14 h-14 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-3">
          <Building2 className="w-7 h-7 text-gray-300" />
        </div>
        <p className="text-gray-500 text-sm">{dot ? `Details for USDOT ${dot} will appear here after lookup.` : "Enter a USDOT number to see the carrier snapshot."}</p>
      </div>
    );
  }
  const row = (k: string, v?: string) =>
    v ? (
      <div className="py-1.5 border-b border-gray-100 last:border-0">
        <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">{k}</p>
        <p className="text-sm font-bold text-navy break-words">{v}</p>
      </div>
    ) : null;
  const active = /AUTHORIZED|ACTIVE/i.test(data.operatingStatus) && !/NOT/i.test(data.operatingStatus);
  return (
    <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-black text-navy">USDOT {data.usdotNumber}</h3>
        {data.operatingStatus && (
          <span className={`text-[10px] font-black px-2 py-1 rounded-full ${active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>{data.operatingStatus}</span>
        )}
      </div>
      {row("Legal name", data.legalName)}
      {row("DBA", data.dbaName)}
      {row("Entity type", data.entityType)}
      {row("MC / FF #", data.mcNumber)}
      {row("Physical address", data.physicalAddress)}
      {row("Phone", data.phone)}
      <div className="grid grid-cols-2 gap-2">
        {row("Power units", data.powerUnits)}
        {row("Drivers", data.drivers)}
        {row("MCS-150 date", data.mcs150LastUpdate)}
        {row("Mileage", data.mcs150Mileage ? `${data.mcs150Mileage}${data.mileageYear ? ` (${data.mileageYear})` : ""}` : "")}
      </div>
      {data.oos && data.oos !== "None" && row("Out of service", data.oos)}
      <p className="text-[10px] text-gray-400 mt-3">Source: FMCSA public records. Verify before filing.</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Contact step (shared by all forms)                                 */
/* ------------------------------------------------------------------ */
export function ContactFields({
  value, onChange, errors, title = "Your contact information", subtitle = "The person we should contact about this filing.", extra,
}: {
  value: ContactInfo; onChange: (v: ContactInfo) => void; errors: Partial<Record<keyof ContactInfo, string>>; title?: string; subtitle?: string; extra?: ReactNode;
}) {
  const set = (k: keyof ContactInfo, v: string) => onChange({ ...value, [k]: v });
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-navy">{title}</h2>
        <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextInput label="First name" required icon={<User className="w-4 h-4" />} value={value.firstName} onChange={(e) => set("firstName", e.target.value)} error={errors.firstName} autoComplete="given-name" />
        <TextInput label="Last name" required icon={<User className="w-4 h-4" />} value={value.lastName} onChange={(e) => set("lastName", e.target.value)} error={errors.lastName} autoComplete="family-name" />
        <TextInput label="Email address" required type="email" icon={<Mail className="w-4 h-4" />} value={value.email} onChange={(e) => set("email", e.target.value)} error={errors.email} autoComplete="email" hint="Confirmation and documents are sent here" />
        <TextInput label="Mobile phone" required type="tel" icon={<Phone className="w-4 h-4" />} value={value.phone} onChange={(e) => set("phone", formatPhone(e.target.value))} error={errors.phone} autoComplete="tel" placeholder="(555) 000-0000" />
      </div>
      {extra}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Review + consent                                                    */
/* ------------------------------------------------------------------ */
export function ReviewStep({
  groups, contact, consent, onConsent, consentError, fee, feeNote, extraNote,
}: {
  groups: { title: string; rows: [string, ReactNode][] }[];
  contact: ContactInfo;
  consent: boolean;
  onConsent: (v: boolean) => void;
  consentError?: string;
  fee?: string;
  feeNote?: string;
  extraNote?: ReactNode;
}) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-navy">Review & submit</h2>
        <p className="text-gray-500 text-sm mt-1">Please verify everything is correct. Use “Back” to make changes.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {groups.map((g) => (
          <ReviewGroup key={g.title} title={g.title}>
            {g.rows.map(([k, v]) => <ReviewRow key={k} label={k} value={v} />)}
          </ReviewGroup>
        ))}
        <ReviewGroup title="Contact">
          <ReviewRow label="Name" value={`${contact.firstName} ${contact.lastName}`.trim()} />
          <ReviewRow label="Email" value={contact.email} />
          <ReviewRow label="Phone" value={contact.phone} />
        </ReviewGroup>
        {fee && (
          <ReviewGroup title="Estimated fees">
            <div className="flex justify-between items-end py-1">
              <span className="text-gray-500 text-sm">{feeNote || "Total (government + service)"}</span>
              <span className="text-2xl font-black text-navy">{fee}</span>
            </div>
            <p className="text-[11px] text-gray-400 mt-1">No payment is taken now. A specialist confirms the total and sends a secure payment link.</p>
          </ReviewGroup>
        )}
      </div>
      {extraNote}
      <InfoNote>
        <Checkbox id="consent" checked={consent} onChange={onConsent} error={consentError}>
          I certify the information provided is true and accurate, that I am authorized to act on behalf of this business, and I authorize {site.name} (a private third-party service, not affiliated with USDOT/FMCSA) to prepare and file on my behalf. I agree to the{" "}
          <a href="#/terms" className="underline font-bold">Terms</a> and <a href="#/privacy" className="underline font-bold">Privacy Policy</a>.
        </Checkbox>
      </InfoNote>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Success screen                                                      */
/* ------------------------------------------------------------------ */
export function SuccessScreen({ result, serviceLabel, nextSteps, email }: { result: SubmissionResult; serviceLabel: string; nextSteps?: string[]; email: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(result.reference).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };
  const steps = nextSteps || [
    "A filing specialist reviews your information (usually within 1 business day).",
    "We contact you if anything is missing, then send a secure payment link.",
    "Your filing is submitted and confirmation documents are emailed to you.",
  ];
  return (
    <div className="max-w-2xl mx-auto px-4 py-10 sm:py-16">
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 sm:p-10 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-green-600" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-navy mb-2">Request received!</h1>
        <p className="text-gray-500 mb-6">Your <strong>{serviceLabel}</strong> request has been submitted.</p>

        <div className="bg-gray-50 rounded-2xl p-5 mb-6">
          <p className="text-xs uppercase tracking-widest font-bold text-gray-400 mb-1">Reference number</p>
          <div className="flex items-center justify-center gap-2">
            <span className="text-2xl sm:text-3xl font-black text-navy font-mono">{result.reference}</span>
            <button onClick={copy} className="p-2 rounded-lg hover:bg-gray-200 text-gray-500" aria-label="Copy reference">
              {copied ? <Check className="w-5 h-5 text-green-600" /> : <Copy className="w-5 h-5" />}
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            {result.offline
              ? "We couldn't reach our server, so this has been saved on your device. Please also call us with your reference number."
              : <>A confirmation has been sent to <strong>{email}</strong>. Status: {STATUS_LABELS[result.status] || result.status}.</>}
          </p>
        </div>

        <div className="text-left mb-8">
          <h3 className="font-bold text-navy mb-3">What happens next</h3>
          <ol className="space-y-2">
            {steps.map((s, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                <span className="w-6 h-6 rounded-full bg-amber/15 text-amber font-black text-xs flex items-center justify-center flex-shrink-0">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button onClick={() => navigate("/")} className="bg-navy text-white font-bold py-3 px-6 rounded-xl hover:bg-navy/90 flex items-center justify-center gap-2">
            <Home className="w-4 h-4" /> Back to home
          </button>
          <a href={site.phoneHref} className="border-2 border-navy text-navy font-bold py-3 px-6 rounded-xl hover:bg-gray-50 flex items-center justify-center gap-2">
            <Phone className="w-4 h-4" /> {site.phone}
          </a>
        </div>
        <p className="text-[11px] text-gray-400 mt-6 flex items-center justify-center gap-1">
          <ShieldCheck className="w-3 h-3" /> Your information is transmitted securely and used only to process your filing.
        </p>
      </motion.div>
    </div>
  );
}
