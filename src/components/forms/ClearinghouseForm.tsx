import { useState } from "react";
import { UserCheck, Search, ClipboardList, Users, User, Building2 } from "lucide-react";
import { useWizard } from "../../lib/useWizard";
import { FormPage, ContactFields, ReviewStep, SuccessScreen, CarrierLookup, CarrierCard } from "../ui/FormShell";
import { FormNav, OptionCards, TextInput, Select, YesNo, NumberStepper, SectionTitle, InfoNote, FieldError } from "../ui/Form";
import { US_STATES } from "../../data/usStates";
import { CarrierData } from "../../services/dotService";

const STEPS = ["Service", "Details", "Contact", "Review"];

const initial = {
  service: "" as "" | "employer-registration" | "owner-operator" | "driver-registration" | "queries" | "annual-query" | "ctpa",
  dot: "",
  carrier: null as CarrierData | null,
  manual: false,
  legalName: "",
  role: "" as "" | "employer" | "owner-operator" | "driver",
  cdlDrivers: 1,
  hasLoginGov: null as boolean | null,
  hasClearinghouseAccount: null as boolean | null,
  hasCtpa: null as boolean | null,
  ctpaName: "",
  inDrugConsortium: null as boolean | null,
  queryType: "" as "" | "pre-employment" | "annual" | "both",
  driverCount: 1,
  // driver role
  cdlState: "",
  cdlNumberLast4: "",
  notes: "",
};
type Data = typeof initial;

const SERVICES = [
  { id: "employer-registration", title: "Employer registration", description: "Register your company & designate a C/TPA", icon: <Building2 className="w-5 h-5" /> },
  { id: "owner-operator", title: "Owner-operator setup", description: "Employer + driver roles, C/TPA designation (required)", icon: <UserCheck className="w-5 h-5" /> },
  { id: "driver-registration", title: "Driver registration", description: "CDL holder – respond to consent requests & view your record", icon: <User className="w-5 h-5" /> },
  { id: "queries", title: "Pre-employment queries", description: "Full query before hiring a CDL driver", icon: <Search className="w-5 h-5" /> },
  { id: "annual-query", title: "Annual limited queries", description: "Required once a year for every CDL driver", icon: <ClipboardList className="w-5 h-5" /> },
  { id: "ctpa", title: "C/TPA & drug consortium", description: "Random testing pool + Clearinghouse reporting", icon: <Users className="w-5 h-5" /> },
] as const;

export default function ClearinghouseForm({ onExit }: { onExit: () => void }) {
  const [dotInput, setDotInput] = useState("");
  const w = useWizard<Data>({
    service: "clearinghouse",
    serviceLabel: "FMCSA Drug & Alcohol Clearinghouse",
    totalSteps: STEPS.length,
    initialData: initial,
    contactStep: 3,
    validateStep: (s, d) => {
      const e: Record<string, string> = {};
      if (s === 1 && !d.service) e.service = "Select a service";
      if (s === 2) {
        const isDriver = d.service === "driver-registration";
        if (!isDriver) {
          if (!d.carrier && !d.manual) e.lookup = "Look up your USDOT number or enter details manually";
          if (d.manual && !/^\d{5,8}$/.test(d.dot)) e.dot = "Enter a valid USDOT number";
          if (d.manual && !d.legalName.trim()) e.legalName = "Legal name is required";
          if (d.cdlDrivers < 1) e.cdlDrivers = "Enter number of CDL drivers";
          if (d.hasClearinghouseAccount === null) e.hasClearinghouseAccount = "Please answer";
          if (d.hasCtpa === null) e.hasCtpa = "Please answer";
          if (d.hasCtpa && !d.ctpaName.trim()) e.ctpaName = "Enter your C/TPA name";
          if ((d.service === "queries" || d.service === "annual-query") && !d.queryType) e.queryType = "Select query type";
        } else {
          if (!d.cdlState) e.cdlState = "Select CDL state";
          if (!/^\d{4}$/.test(d.cdlNumberLast4)) e.cdlNumberLast4 = "Enter the last 4 of your CDL";
        }
        if (d.hasLoginGov === null) e.hasLoginGov = "Please answer";
      }
      return e;
    },
    buildSummary: (d) => ({
      "Service": SERVICES.find((x) => x.id === d.service)?.title || d.service,
      "USDOT": d.dot,
      "Legal name": d.carrier?.legalName || d.legalName,
      "CDL drivers": d.service === "driver-registration" ? "" : String(d.cdlDrivers),
      "Login.gov account": d.hasLoginGov ? "Yes" : "No",
      "Existing Clearinghouse account": d.hasClearinghouseAccount === null ? "" : d.hasClearinghouseAccount ? "Yes" : "No",
      "C/TPA": d.hasCtpa ? d.ctpaName : d.hasCtpa === false ? "None – needs one" : "",
      "In drug consortium": d.inDrugConsortium === null ? "" : d.inDrugConsortium ? "Yes" : "No",
      "Query type": d.queryType,
      "Drivers to query": d.queryType ? String(d.driverCount) : "",
      "CDL": d.cdlState ? `${d.cdlState} ••••${d.cdlNumberLast4}` : "",
      "Notes": d.notes,
    }),
  });

  const d = w.data;
  const isDriver = d.service === "driver-registration";
  if (w.result) {
    return (
      <SuccessScreen
        result={w.result}
        serviceLabel="Clearinghouse"
        email={w.contact.email}
        nextSteps={[
          "A specialist calls to walk you through Login.gov identity verification (FMCSA requires the account holder to do this step personally).",
          isDriver ? "We help you complete your driver registration and check your record." : "We complete your employer registration, purchase your query plan and designate your C/TPA.",
          d.hasCtpa === false && !isDriver ? "We enroll you in a DOT random testing consortium so violations and queries are handled for you." : "You receive written confirmation and a compliance checklist for annual queries.",
        ]}
      />
    );
  }

  return (
    <FormPage
      title="Drug & Alcohol Clearinghouse"
      subtitle="Registration, queries and C/TPA designation for CDL employers, owner-operators and drivers."
      steps={STEPS}
      step={w.step}
      onExit={onExit}
      badge="49 CFR Part 382"
      aside={
        <>
          {!isDriver && <CarrierCard data={d.carrier} dot={d.dot} />}
          <InfoNote tone="blue">
            <strong>Owner-operators:</strong> you must register as an employer <em>and</em> a driver, and you must designate a C/TPA – you cannot self-report.
          </InfoNote>
        </>
      }
    >
      {w.step === 1 && (
        <div>
          <SectionTitle step={1} title="What do you need help with?" />
          <OptionCards value={d.service} onChange={(v) => w.update("service", v)} options={SERVICES as unknown as { id: Data["service"]; title: string; description?: string; icon?: React.ReactNode }[]} />
          <FieldError error={w.errors.service} />
        </div>
      )}

      {w.step === 2 && (
        <div className="space-y-8">
          {!isDriver ? (
            <>
              <section className="space-y-4">
                <SectionTitle step={2} title="Company" />
                <CarrierLookup value={dotInput} onChange={setDotInput} allowMc={false} onFound={(c, manual) => (c ? w.patch({ carrier: c, manual: false, dot: c.usdotNumber, legalName: c.legalName, cdlDrivers: Math.max(1, parseInt(c.drivers || "1", 10) || 1) }) : w.patch({ carrier: null, manual, dot: dotInput }))} />
                <FieldError error={w.errors.lookup} />
                {d.manual && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <TextInput label="USDOT number" required inputMode="numeric" value={d.dot} onChange={(e) => w.update("dot", e.target.value.replace(/\D/g, "").slice(0, 8))} error={w.errors.dot} />
                    <TextInput label="Legal business name" required value={d.legalName} onChange={(e) => w.update("legalName", e.target.value)} error={w.errors.legalName} />
                  </div>
                )}
                <NumberStepper label="Number of CDL drivers" hint="Include yourself if you drive" value={d.cdlDrivers} onChange={(v) => w.update("cdlDrivers", v)} min={1} />
                <FieldError error={w.errors.cdlDrivers} />
              </section>
              <section className="space-y-3">
                <SectionTitle title="Current status" />
                <YesNo label="Do you have a Login.gov account?" hint="FMCSA requires Login.gov for all Clearinghouse access." value={d.hasLoginGov} onChange={(v) => w.update("hasLoginGov", v)} />
                <FieldError error={w.errors.hasLoginGov} />
                <YesNo label="Is your company already registered in the Clearinghouse?" value={d.hasClearinghouseAccount} onChange={(v) => w.update("hasClearinghouseAccount", v)} />
                <FieldError error={w.errors.hasClearinghouseAccount} />
                <YesNo label="Do you have a C/TPA (consortium / third-party administrator)?" hint="Manages your DOT testing program and reports to the Clearinghouse." value={d.hasCtpa} onChange={(v) => w.update("hasCtpa", v)} />
                <FieldError error={w.errors.hasCtpa} />
                {d.hasCtpa && <TextInput label="C/TPA name" required value={d.ctpaName} onChange={(e) => w.update("ctpaName", e.target.value)} error={w.errors.ctpaName} wrapperClassName="sm:w-2/3" />}
                <YesNo label="Are your drivers enrolled in a DOT random testing pool?" value={d.inDrugConsortium} onChange={(v) => w.update("inDrugConsortium", v)} />
                {(d.service === "queries" || d.service === "annual-query") && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <Select label="Query type" required value={d.queryType} onChange={(e) => w.update("queryType", e.target.value as Data["queryType"])} error={w.errors.queryType} options={[
                      { value: "pre-employment", label: "Pre-employment (full query)" }, { value: "annual", label: "Annual (limited query)" }, { value: "both", label: "Both" },
                    ]} />
                    <NumberStepper label="Drivers to query" value={d.driverCount} onChange={(v) => w.update("driverCount", v)} min={1} />
                  </div>
                )}
              </section>
            </>
          ) : (
            <section className="space-y-4">
              <SectionTitle step={2} title="Your CDL" subtitle="We never store your full CDL number – only the state and last 4 digits so we can identify your record." />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Select label="CDL state of issuance" required value={d.cdlState} onChange={(e) => w.update("cdlState", e.target.value)} error={w.errors.cdlState} options={US_STATES} />
                <TextInput label="Last 4 digits of CDL" required inputMode="numeric" value={d.cdlNumberLast4} onChange={(e) => w.update("cdlNumberLast4", e.target.value.replace(/\D/g, "").slice(0, 4))} error={w.errors.cdlNumberLast4} />
              </div>
              <YesNo label="Do you have a Login.gov account?" value={d.hasLoginGov} onChange={(v) => w.update("hasLoginGov", v)} />
              <FieldError error={w.errors.hasLoginGov} />
            </section>
          )}
        </div>
      )}

      {w.step === 3 && <ContactFields value={w.contact} onChange={w.setContact} errors={w.errors} extra={<TextInput label="Notes (optional)" value={d.notes} onChange={(e) => w.update("notes", e.target.value)} />} />}

      {w.step === 4 && (
        <>
          <ReviewStep
            contact={w.contact}
            consent={w.consent}
            onConsent={w.setConsent}
            consentError={w.errors.consent}
            fee="Quote"
            feeNote="Depends on query plan & consortium enrollment"
            groups={[
              { title: "Service", rows: [["Requested", SERVICES.find((x) => x.id === d.service)?.title], ["USDOT", d.dot], ["Company", d.carrier?.legalName || d.legalName], ["CDL drivers", isDriver ? "" : String(d.cdlDrivers)]] },
              { title: "Status", rows: [["Login.gov", d.hasLoginGov ? "Yes" : "No"], ["Registered", d.hasClearinghouseAccount === null ? "" : d.hasClearinghouseAccount ? "Yes" : "No"], ["C/TPA", d.hasCtpa ? d.ctpaName : d.hasCtpa === false ? "None" : ""], ["Query", d.queryType ? `${d.queryType} × ${d.driverCount}` : ""], ["CDL", d.cdlState ? `${d.cdlState} ••••${d.cdlNumberLast4}` : ""]] },
            ]}
          />
          {w.submitError && <InfoNote tone="red">{w.submitError}</InfoNote>}
        </>
      )}

      <FormNav onBack={() => w.back(onExit)} onNext={w.next} isFirst={w.step === 1} isLast={w.step === STEPS.length} nextLabel={w.step === STEPS.length ? "Submit request" : "Continue"} loading={w.submitting} />
    </FormPage>
  );
}
