import { useState } from "react";
import { Truck, Handshake, Package, Building2 } from "lucide-react";
import { useWizard } from "../../lib/useWizard";
import { FormPage, ContactFields, ReviewStep, SuccessScreen, CarrierLookup, CarrierCard } from "../ui/FormShell";
import { FormNav, OptionCards, TextInput, Select, YesNo, NumberStepper, SectionTitle, InfoNote, FieldError } from "../ui/Form";
import { US_STATES, NON_UCR_STATES } from "../../data/usStates";
import { CarrierData } from "../../services/dotService";
import { pricing, formatUSD } from "../../config/site";

const STEPS = ["Carrier", "Fleet", "Contact", "Review"];
const currentYear = new Date().getFullYear();
const YEARS = [currentYear, currentYear + 1].map((y) => ({ value: String(y), label: `${y} registration year` }));

const initial = {
  dot: "",
  carrier: null as CarrierData | null,
  manual: false,
  legalName: "",
  baseState: "",
  registrationYear: String(currentYear + (new Date().getMonth() >= 9 ? 1 : 0)), // UCR opens Oct 1 for next year
  registrantType: "" as "" | "motor-carrier" | "broker" | "freight-forwarder" | "leasing",
  powerUnits: 0,
  reduceUnits: null as boolean | null,
  intrastateOnlyUnits: 0,
  isRenewal: null as boolean | null,
  priorYearsUnpaid: null as boolean | null,
  notes: "",
};
type Data = typeof initial;

export function ucrBracket(units: number) {
  if (units <= 2) return "0-2";
  if (units <= 5) return "3-5";
  if (units <= 20) return "6-20";
  if (units <= 100) return "21-100";
  if (units <= 1000) return "101-1000";
  return "1001+";
}

export default function UCRForm({ onExit, prefilledDot = "" }: { onExit: () => void; prefilledDot?: string }) {
  const [dotInput, setDotInput] = useState(prefilledDot);
  const w = useWizard<Data>({
    service: "ucr",
    serviceLabel: "UCR Registration",
    totalSteps: STEPS.length,
    initialData: { ...initial, dot: prefilledDot },
    contactStep: 3,
    validateStep: (s, d) => {
      const e: Record<string, string> = {};
      if (s === 1) {
        if (!d.carrier && !d.manual) e.lookup = "Look up your USDOT number or choose to enter details manually";
        if (d.manual && !d.legalName.trim()) e.legalName = "Legal name is required";
        if (d.manual && !/^\d{5,8}$/.test(d.dot)) e.dot = "Enter a valid USDOT number";
        if (!d.baseState) e.baseState = "Select your base state";
        if (!d.registrantType) e.registrantType = "Select your registrant type";
      }
      if (s === 2) {
        if (d.registrantType === "motor-carrier" && d.powerUnits < 1) e.powerUnits = "Enter the number of commercial vehicles";
        if (d.isRenewal === null) e.isRenewal = "Please answer";
        if (d.priorYearsUnpaid === null) e.priorYearsUnpaid = "Please answer";
      }
      return e;
    },
    buildSummary: (d) => ({
      "USDOT": d.dot,
      "Legal name": d.carrier?.legalName || d.legalName,
      "Base state": d.baseState,
      "Registration year": d.registrationYear,
      "Registrant type": d.registrantType,
      "Fleet size": String(feeUnits(d)),
      "Bracket": ucrBracket(feeUnits(d)),
      "Renewal": d.isRenewal ? "Yes" : "No",
      "Prior years owed": d.priorYearsUnpaid ? "Yes" : "No",
      "Est. total": formatUSD(total(d)),
      "Notes": d.notes,
    }),
  });

  const d = w.data;
  const feeUnitsVal = feeUnits(d);
  const bracket = ucrBracket(feeUnitsVal);
  const govFee = pricing.ucrGovernmentFee[bracket];

  if (w.result) {
    return (
      <SuccessScreen
        result={w.result}
        serviceLabel="UCR Registration"
        email={w.contact.email}
        nextSteps={[
          "We verify your fleet size against your MCS-150 record (UCR uses the higher of the two unless you file a reduction).",
          "You receive a secure payment link for the government fee plus our service fee.",
          "Your UCR is filed and the receipt is emailed to you – keep a copy in every truck.",
        ]}
      />
    );
  }

  return (
    <FormPage
      title="UCR Registration"
      subtitle={`Unified Carrier Registration for the ${d.registrationYear} year. Fees are set federally by fleet size.`}
      steps={STEPS}
      step={w.step}
      onExit={onExit}
      badge="Annual filing"
      aside={<><CarrierCard data={d.carrier} dot={d.dot} /><FeeCard bracket={bracket} gov={govFee} service={pricing.ucrServiceFee} /></>}
    >
      {w.step === 1 && (
        <div className="space-y-8">
          <section className="space-y-4">
            <SectionTitle step={1} title="Find your carrier record" subtitle="We pull your legal name and fleet size from FMCSA so the filing matches your MCS-150." />
            <CarrierLookup
              value={dotInput}
              onChange={setDotInput}
              autoRun={Boolean(prefilledDot)}
              onFound={(c, manual) => {
                if (c) {
                  const st = c.physicalAddress.match(/,\s*([A-Z]{2})\s+\d{5}/)?.[1] || "";
                  w.patch({ carrier: c, manual: false, dot: c.usdotNumber, legalName: c.legalName, baseState: st, powerUnits: parseInt(c.powerUnits || "0", 10) || 0 });
                } else {
                  w.patch({ carrier: null, manual, dot: dotInput });
                }
              }}
            />
            <FieldError error={w.errors.lookup} />
            {d.manual && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TextInput label="USDOT number" required inputMode="numeric" value={d.dot} onChange={(e) => w.update("dot", e.target.value.replace(/\D/g, "").slice(0, 8))} error={w.errors.dot} />
                <TextInput label="Legal business name" required value={d.legalName} onChange={(e) => w.update("legalName", e.target.value)} error={w.errors.legalName} />
              </div>
            )}
            {d.carrier && <InfoNote tone="green">Found <strong>{d.carrier.legalName}</strong>. If this isn't your company, correct the USDOT number above.</InfoNote>}
          </section>

          <section className="space-y-4">
            <SectionTitle title="Registration details" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select label="Registration year" required value={d.registrationYear} onChange={(e) => w.update("registrationYear", e.target.value)} options={YEARS} placeholder="" />
              <Select label="Base state" required hint="State of your principal place of business" value={d.baseState} onChange={(e) => w.update("baseState", e.target.value)} error={w.errors.baseState} options={US_STATES} />
            </div>
            {NON_UCR_STATES.includes(d.baseState) && (
              <InfoNote tone="blue">{US_STATES.find((s) => s.value === d.baseState)?.label} does not participate in UCR. You still must register – we'll file through the nearest participating state for you.</InfoNote>
            )}
            <div>
              <SectionTitle title="Registrant type" />
              <OptionCards
                value={d.registrantType}
                onChange={(v) => w.update("registrantType", v)}
                options={[
                  { id: "motor-carrier", title: "Motor carrier", description: "Operate trucks or buses interstate (for-hire or private)", icon: <Truck className="w-5 h-5" /> },
                  { id: "broker", title: "Broker", description: "Arrange freight – no vehicles (always lowest bracket)", icon: <Handshake className="w-5 h-5" /> },
                  { id: "freight-forwarder", title: "Freight forwarder", icon: <Package className="w-5 h-5" /> },
                  { id: "leasing", title: "Leasing company", description: "Lease vehicles without drivers", icon: <Building2 className="w-5 h-5" /> },
                ]}
              />
              <FieldError error={w.errors.registrantType} />
            </div>
          </section>
        </div>
      )}

      {w.step === 2 && (
        <div className="space-y-6">
          <SectionTitle step={2} title="Fleet size" subtitle="Count all commercial motor vehicles you operate in interstate commerce (trucks, tractors, buses – not trailers)." />
          {d.registrantType === "motor-carrier" ? (
            <>
              <NumberStepper label="Commercial motor vehicles" hint={d.carrier?.powerUnits ? `Your MCS-150 shows ${d.carrier.powerUnits} power units` : "Power units only – no trailers"} value={d.powerUnits} onChange={(v) => w.update("powerUnits", v)} />
              <FieldError error={w.errors.powerUnits} />
              <YesNo label="Do any of these vehicles operate only intrastate (never cross state lines)?" hint="You may exclude vehicles used exclusively in intrastate commerce." value={d.reduceUnits} onChange={(v) => w.update("reduceUnits", v)} />
              {d.reduceUnits && (
                <NumberStepper label="Intrastate-only vehicles to exclude" value={d.intrastateOnlyUnits} onChange={(v) => w.update("intrastateOnlyUnits", Math.min(v, d.powerUnits))} />
              )}
            </>
          ) : (
            <InfoNote tone="blue">Brokers, freight forwarders and leasing companies without vehicles always register in the <strong>0–2 vehicle</strong> bracket ({formatUSD(pricing.ucrGovernmentFee["0-2"])} government fee).</InfoNote>
          )}
          <div className="bg-navy text-white rounded-2xl p-5 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-white/60 font-bold">Your bracket</p>
              <p className="text-xl font-black">{bracket} vehicles</p>
            </div>
            <div className="text-right">
              <p className="text-xs uppercase tracking-widest text-white/60 font-bold">Government fee</p>
              <p className="text-xl font-black text-amber">{formatUSD(govFee)}</p>
            </div>
          </div>
          <YesNo label="Have you registered for UCR in a previous year?" value={d.isRenewal} onChange={(v) => w.update("isRenewal", v)} />
          <FieldError error={w.errors.isRenewal} />
          <YesNo label="Do you owe UCR fees for any prior year?" hint="Enforcement can back-bill unpaid years. We can file those too." value={d.priorYearsUnpaid} onChange={(v) => w.update("priorYearsUnpaid", v)} />
          <FieldError error={w.errors.priorYearsUnpaid} />
        </div>
      )}

      {w.step === 3 && (
        <ContactFields value={w.contact} onChange={w.setContact} errors={w.errors} extra={<TextInput label="Notes (optional)" value={d.notes} onChange={(e) => w.update("notes", e.target.value)} />} />
      )}

      {w.step === 4 && (
        <>
          <ReviewStep
            contact={w.contact}
            consent={w.consent}
            onConsent={w.setConsent}
            consentError={w.errors.consent}
            fee={formatUSD(total(d))}
            feeNote={`${formatUSD(govFee)} government + ${formatUSD(pricing.ucrServiceFee)} service`}
            groups={[
              { title: "Carrier", rows: [["USDOT", d.dot], ["Legal name", d.carrier?.legalName || d.legalName], ["Base state", d.baseState], ["Type", d.registrantType]] },
              { title: "Registration", rows: [["Year", d.registrationYear], ["Vehicles counted", String(feeUnitsVal)], ["Bracket", bracket], ["Renewal", d.isRenewal ? "Yes" : "No"], ["Prior years owed", d.priorYearsUnpaid ? "Yes" : "No"]] },
            ]}
          />
          {w.submitError && <InfoNote tone="red">{w.submitError}</InfoNote>}
        </>
      )}

      <FormNav onBack={() => w.back(onExit)} onNext={w.next} isFirst={w.step === 1} isLast={w.step === STEPS.length} nextLabel={w.step === STEPS.length ? "Submit registration" : "Continue"} loading={w.submitting} />
    </FormPage>
  );
}

function feeUnits(d: Data) {
  if (d.registrantType && d.registrantType !== "motor-carrier") return 0;
  return Math.max(0, d.powerUnits - (d.reduceUnits ? d.intrastateOnlyUnits : 0));
}
function total(d: Data) {
  return pricing.ucrGovernmentFee[ucrBracket(feeUnits(d))] + pricing.ucrServiceFee;
}

function FeeCard({ bracket, gov, service }: { bracket: string; gov: number; service: number }) {
  return (
    <div className="bg-amber/10 border border-amber/20 rounded-3xl p-5">
      <h3 className="font-black text-navy mb-3">Fee estimate</h3>
      <div className="space-y-1.5 text-sm">
        <div className="flex justify-between"><span className="text-gray-600">Bracket</span><span className="font-bold text-navy">{bracket} vehicles</span></div>
        <div className="flex justify-between"><span className="text-gray-600">UCR government fee</span><span className="font-bold text-navy">{formatUSD(gov)}</span></div>
        <div className="flex justify-between"><span className="text-gray-600">Filing service</span><span className="font-bold text-navy">{formatUSD(service)}</span></div>
        <div className="flex justify-between pt-2 border-t border-amber/20 text-base"><span className="font-bold text-navy">Total</span><span className="font-black text-navy">{formatUSD(gov + service)}</span></div>
      </div>
      <p className="text-[11px] text-gray-500 mt-3">Government fees are set annually by the UCR Board. Nothing is charged until a specialist confirms your filing.</p>
    </div>
  );
}
