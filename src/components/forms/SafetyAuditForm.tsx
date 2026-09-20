import { useState } from "react";
import { ClipboardCheck, FileSearch, Wrench, TrendingUp, ShieldAlert } from "lucide-react";
import { useWizard } from "../../lib/useWizard";
import { FormPage, ContactFields, ReviewStep, SuccessScreen, CarrierLookup, CarrierCard } from "../ui/FormShell";
import { FormNav, OptionCards, TextInput, TextArea, Select, YesNo, NumberStepper, SectionTitle, InfoNote, FieldError } from "../ui/Form";
import { CarrierData } from "../../services/dotService";

const STEPS = ["Carrier", "Audit", "Readiness", "Contact", "Review"];

const AUDIT_TYPES = [
  { id: "new-entrant", title: "New Entrant Safety Audit", description: "Within first 12 months of your USDOT number", icon: <ClipboardCheck className="w-5 h-5" /> },
  { id: "compliance-review", title: "Compliance Review / Investigation", description: "FMCSA on-site or off-site investigation", icon: <FileSearch className="w-5 h-5" /> },
  { id: "cap", title: "Corrective Action Plan (CAP)", description: "Failed audit or proposed unsatisfactory rating", icon: <Wrench className="w-5 h-5" /> },
  { id: "rating-upgrade", title: "Safety Rating Upgrade", description: "Conditional → Satisfactory", icon: <TrendingUp className="w-5 h-5" /> },
  { id: "mock-audit", title: "Mock audit / compliance check", description: "Find gaps before FMCSA does", icon: <ShieldAlert className="w-5 h-5" /> },
];

const RECORDS = [
  { id: "dq-files", label: "Driver Qualification files (application, MVR, medical card, road test)" },
  { id: "hos", label: "Hours-of-Service records / ELD data (last 6 months)" },
  { id: "drug-alcohol", label: "Drug & alcohol testing program (pre-employment tests, random pool, Clearinghouse queries)" },
  { id: "maintenance", label: "Vehicle maintenance & annual inspection records" },
  { id: "dvir", label: "Driver Vehicle Inspection Reports (DVIRs)" },
  { id: "insurance", label: "Proof of insurance (MCS-90 / BMC-91)" },
  { id: "accident-register", label: "Accident register (3 years)" },
  { id: "hazmat", label: "Hazmat training / security plan (if applicable)" },
];

const initial = {
  dot: "",
  carrier: null as CarrierData | null,
  manual: false,
  legalName: "",
  auditType: "",
  hasNotice: null as boolean | null,
  auditDate: "",
  auditFormat: "" as "" | "on-site" | "off-site" | "unknown",
  currentRating: "" as "" | "none" | "satisfactory" | "conditional" | "unsatisfactory",
  powerUnits: 1,
  drivers: 1,
  hazmat: null as boolean | null,
  passengers: null as boolean | null,
  recordsReady: [] as string[],
  eldProvider: "",
  recentAccidents: null as boolean | null,
  recentOos: null as boolean | null,
  concerns: "",
  notes: "",
};
type Data = typeof initial;

export default function SafetyAuditForm({ onExit, prefilledDot = "" }: { onExit: () => void; prefilledDot?: string }) {
  const [dotInput, setDotInput] = useState(prefilledDot);
  const w = useWizard<Data>({
    service: "safety-audit",
    serviceLabel: "DOT Safety Audit Assistance",
    totalSteps: STEPS.length,
    initialData: { ...initial, dot: prefilledDot },
    contactStep: 4,
    validateStep: (s, d) => {
      const e: Record<string, string> = {};
      if (s === 1) {
        if (!d.carrier && !d.manual) e.lookup = "Look up your USDOT number or enter details manually";
        if (d.manual && !/^\d{5,8}$/.test(d.dot)) e.dot = "Enter a valid USDOT number";
        if (d.manual && !d.legalName.trim()) e.legalName = "Legal name is required";
      }
      if (s === 2) {
        if (!d.auditType) e.auditType = "Select the type of help you need";
        if (d.hasNotice === null) e.hasNotice = "Please answer";
        if (d.hasNotice && !d.auditDate) e.auditDate = "Enter the scheduled date";
        if (!d.currentRating) e.currentRating = "Select your current rating";
      }
      if (s === 3) {
        if (d.hazmat === null) e.hazmat = "Please answer";
        if (d.passengers === null) e.passengers = "Please answer";
        if (d.recentAccidents === null) e.recentAccidents = "Please answer";
        if (d.recentOos === null) e.recentOos = "Please answer";
      }
      return e;
    },
    buildSummary: (d) => ({
      "USDOT": d.dot,
      "Legal name": d.carrier?.legalName || d.legalName,
      "Audit type": AUDIT_TYPES.find((a) => a.id === d.auditType)?.title || d.auditType,
      "Notice received": d.hasNotice ? `Yes – ${d.auditDate} (${d.auditFormat || "format unknown"})` : "No",
      "Current rating": d.currentRating,
      "Fleet": `${d.powerUnits} units / ${d.drivers} drivers`,
      "Hazmat / Passengers": `${d.hazmat ? "Yes" : "No"} / ${d.passengers ? "Yes" : "No"}`,
      "Records ready": `${d.recordsReady.length}/${RECORDS.length}`,
      "ELD": d.eldProvider,
      "Recent accidents / OOS": `${d.recentAccidents ? "Yes" : "No"} / ${d.recentOos ? "Yes" : "No"}`,
      "Concerns": d.concerns,
      "Notes": d.notes,
    }),
  });

  const d = w.data;
  if (w.result) {
    return (
      <SuccessScreen
        result={w.result}
        serviceLabel="Safety Audit Assistance"
        email={w.contact.email}
        nextSteps={[
          "A compliance specialist reviews your CSA/SMS data and calls you within 1 business day.",
          d.hasNotice ? "We build a day-by-day preparation plan working back from your audit date and send a document checklist." : "We schedule a mock audit and send you a document checklist tailored to your operation.",
          "We prepare the required records with you and, if needed, represent you during the audit or draft your Corrective Action Plan.",
        ]}
      />
    );
  }

  const toggleRecord = (id: string) => w.update("recordsReady", d.recordsReady.includes(id) ? d.recordsReady.filter((x) => x !== id) : [...d.recordsReady, id]);

  return (
    <FormPage
      title="DOT Safety Audit Help"
      subtitle="New entrant audits, compliance reviews, corrective action plans and rating upgrades."
      steps={STEPS}
      step={w.step}
      onExit={onExit}
      badge="Compliance"
      aside={
        <>
          <CarrierCard data={d.carrier} dot={d.dot} />
          {d.hasNotice && d.auditDate && (
            <InfoNote tone="red">
              <strong>Audit in {Math.max(0, Math.ceil((new Date(d.auditDate).getTime() - Date.now()) / 86_400_000))} days.</strong> Submit now – we prioritise carriers with a scheduled date.
            </InfoNote>
          )}
        </>
      }
    >
      {w.step === 1 && (
        <section className="space-y-4">
          <SectionTitle step={1} title="Your carrier" subtitle="We'll pull your public safety snapshot to prepare for the call." />
          <CarrierLookup value={dotInput} onChange={setDotInput} allowMc={false} autoRun={Boolean(prefilledDot)} onFound={(c, manual) => (c ? w.patch({ carrier: c, manual: false, dot: c.usdotNumber, legalName: c.legalName, powerUnits: Math.max(1, parseInt(c.powerUnits || "1", 10) || 1), drivers: Math.max(1, parseInt(c.drivers || "1", 10) || 1) }) : w.patch({ carrier: null, manual, dot: dotInput }))} />
          <FieldError error={w.errors.lookup} />
          {d.manual && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextInput label="USDOT number" required inputMode="numeric" value={d.dot} onChange={(e) => w.update("dot", e.target.value.replace(/\D/g, "").slice(0, 8))} error={w.errors.dot} />
              <TextInput label="Legal business name" required value={d.legalName} onChange={(e) => w.update("legalName", e.target.value)} error={w.errors.legalName} />
            </div>
          )}
        </section>
      )}

      {w.step === 2 && (
        <div className="space-y-8">
          <section>
            <SectionTitle step={2} title="What kind of audit?" />
            <OptionCards value={d.auditType} onChange={(v) => w.update("auditType", v)} options={AUDIT_TYPES} />
            <FieldError error={w.errors.auditType} />
          </section>
          <section className="space-y-3">
            <YesNo label="Have you received an audit notice or scheduling letter from FMCSA?" value={d.hasNotice} onChange={(v) => w.update("hasNotice", v)} />
            <FieldError error={w.errors.hasNotice} />
            {d.hasNotice && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TextInput label="Scheduled audit date" required type="date" value={d.auditDate} onChange={(e) => w.update("auditDate", e.target.value)} error={w.errors.auditDate} />
                <Select label="Audit format" value={d.auditFormat} onChange={(e) => w.update("auditFormat", e.target.value as Data["auditFormat"])} options={[
                  { value: "on-site", label: "On-site" }, { value: "off-site", label: "Off-site (upload documents)" }, { value: "unknown", label: "Not sure" },
                ]} />
              </div>
            )}
            <Select label="Current safety rating" required value={d.currentRating} onChange={(e) => w.update("currentRating", e.target.value as Data["currentRating"])} error={w.errors.currentRating} options={[
              { value: "none", label: "Not rated (new entrant)" }, { value: "satisfactory", label: "Satisfactory" }, { value: "conditional", label: "Conditional" }, { value: "unsatisfactory", label: "Unsatisfactory / proposed unsatisfactory" },
            ]} wrapperClassName="sm:w-2/3" />
          </section>
        </div>
      )}

      {w.step === 3 && (
        <div className="space-y-8">
          <section className="space-y-3">
            <SectionTitle step={3} title="Operation snapshot" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <NumberStepper label="Power units" value={d.powerUnits} onChange={(v) => w.update("powerUnits", v)} min={1} />
              <NumberStepper label="Drivers" value={d.drivers} onChange={(v) => w.update("drivers", v)} min={1} />
            </div>
            <YesNo label="Do you haul hazmat?" value={d.hazmat} onChange={(v) => w.update("hazmat", v)} />
            <FieldError error={w.errors.hazmat} />
            <YesNo label="Do you carry passengers?" value={d.passengers} onChange={(v) => w.update("passengers", v)} />
            <FieldError error={w.errors.passengers} />
            <TextInput label="ELD provider" value={d.eldProvider} onChange={(e) => w.update("eldProvider", e.target.value)} placeholder="e.g. Motive, Samsara, Garmin" wrapperClassName="sm:w-2/3" />
          </section>
          <section>
            <SectionTitle title="Which records do you have ready?" subtitle="Be honest – this is how we target our help. Nothing here is shared with FMCSA." />
            <div className="space-y-2">
              {RECORDS.map((r) => {
                const on = d.recordsReady.includes(r.id);
                return (
                  <label key={r.id} className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${on ? "border-amber bg-amber/5" : "border-gray-100 hover:border-gray-300"}`}>
                    <input type="checkbox" checked={on} onChange={() => toggleRecord(r.id)} className="mt-0.5 w-5 h-5 accent-amber" />
                    <span className="text-sm text-navy">{r.label}</span>
                  </label>
                );
              })}
            </div>
          </section>
          <section className="space-y-3">
            <SectionTitle title="Recent history" />
            <YesNo label="Any DOT-recordable accidents in the last 12 months?" value={d.recentAccidents} onChange={(v) => w.update("recentAccidents", v)} />
            <FieldError error={w.errors.recentAccidents} />
            <YesNo label="Any out-of-service violations in the last 12 months?" value={d.recentOos} onChange={(v) => w.update("recentOos", v)} />
            <FieldError error={w.errors.recentOos} />
            <TextArea label="What are you most worried about?" value={d.concerns} onChange={(e) => w.update("concerns", e.target.value)} placeholder="Optional – e.g. missing pre-employment drug tests, HOS violations, medical cards expired…" />
          </section>
        </div>
      )}

      {w.step === 4 && <ContactFields value={w.contact} onChange={w.setContact} errors={w.errors} extra={<TextInput label="Best time to call" value={d.notes} onChange={(e) => w.update("notes", e.target.value)} placeholder="Optional" />} />}

      {w.step === 5 && (
        <>
          <ReviewStep
            contact={w.contact}
            consent={w.consent}
            onConsent={w.setConsent}
            consentError={w.errors.consent}
            fee="Free consultation"
            feeNote="Initial assessment is free; representation is quoted after the call"
            groups={[
              { title: "Carrier", rows: [["USDOT", d.dot], ["Legal name", d.carrier?.legalName || d.legalName], ["Fleet", `${d.powerUnits} units / ${d.drivers} drivers`], ["Hazmat / Passengers", `${d.hazmat ? "Yes" : "No"} / ${d.passengers ? "Yes" : "No"}`]] },
              { title: "Audit", rows: [["Type", AUDIT_TYPES.find((a) => a.id === d.auditType)?.title], ["Notice", d.hasNotice ? `Yes – ${d.auditDate}` : "No"], ["Rating", d.currentRating], ["Records ready", `${d.recordsReady.length} of ${RECORDS.length}`], ["Accidents / OOS", `${d.recentAccidents ? "Yes" : "No"} / ${d.recentOos ? "Yes" : "No"}`]] },
            ]}
          />
          {w.submitError && <InfoNote tone="red">{w.submitError}</InfoNote>}
        </>
      )}

      <FormNav onBack={() => w.back(onExit)} onNext={w.next} isFirst={w.step === 1} isLast={w.step === STEPS.length} nextLabel={w.step === STEPS.length ? "Request assessment" : "Continue"} loading={w.submitting} />
    </FormPage>
  );
}
