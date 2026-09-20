import { useState } from "react";
import { Truck, Handshake, Package, Bus, Globe, Plus, RotateCcw, ArrowLeftRight } from "lucide-react";
import { useWizard } from "../../lib/useWizard";
import { FormPage, ContactFields, ReviewStep, SuccessScreen, CarrierLookup, CarrierCard } from "../ui/FormShell";
import { FormNav, OptionCards, TextInput, YesNo, SectionTitle, InfoNote, FieldError, Checkbox } from "../ui/Form";
import { CarrierData } from "../../services/dotService";
import { pricing, formatUSD } from "../../config/site";

const STEPS = ["Carrier", "Authority", "Insurance", "Contact", "Review"];

const AUTHORITIES = [
  { id: "mc-property", title: "Motor Carrier of Property", description: "For-hire freight (excluding household goods) across state lines", icon: <Truck className="w-5 h-5" />, badge: "$300 FMCSA fee" },
  { id: "mc-hhg", title: "Household Goods Carrier", description: "Moving company – household goods for the public", icon: <Package className="w-5 h-5" />, badge: "$300 FMCSA fee" },
  { id: "mc-passenger", title: "Motor Carrier of Passengers", description: "For-hire passenger transport", icon: <Bus className="w-5 h-5" />, badge: "$300 FMCSA fee" },
  { id: "broker", title: "Broker of Property", description: "Arrange freight – requires $75,000 BMC-84 bond", icon: <Handshake className="w-5 h-5" />, badge: "$300 FMCSA fee" },
  { id: "ff", title: "Freight Forwarder", description: "Consolidate & ship freight in your name", icon: <Package className="w-5 h-5" />, badge: "$300 FMCSA fee" },
  { id: "mx", title: "Mexican Domiciled (MX)", description: "Carrier domiciled in Mexico", icon: <Globe className="w-5 h-5" />, badge: "$300 FMCSA fee" },
];

const initial = {
  dot: "",
  carrier: null as CarrierData | null,
  manual: false,
  legalName: "",
  hasDot: null as boolean | null,
  requestType: "" as "" | "new" | "reinstate" | "transfer" | "add",
  authorities: [] as string[],
  existingMc: "",
  // insurance & process agent
  insuranceStatus: "" as "" | "have" | "quoting" | "need-help",
  insuranceCompany: "",
  cargoType: "" as "" | "general" | "hhg" | "hazmat" | "passengers" | "other",
  needBoc3: null as boolean | null,
  needUcr: null as boolean | null,
  startDate: "",
  notes: "",
};
type Data = typeof initial;

export default function OperatingAuthorityForm({ onExit, prefilledDot = "" }: { onExit: () => void; prefilledDot?: string }) {
  const [dotInput, setDotInput] = useState(prefilledDot);
  const w = useWizard<Data>({
    service: "operating-authority",
    serviceLabel: "Operating Authority (MC Number)",
    totalSteps: STEPS.length,
    initialData: { ...initial, dot: prefilledDot, hasDot: prefilledDot ? true : null },
    contactStep: 4,
    validateStep: (s, d) => {
      const e: Record<string, string> = {};
      if (s === 1) {
        if (d.hasDot === null) e.hasDot = "Please answer";
        if (d.hasDot) {
          if (!d.carrier && !d.manual) e.lookup = "Look up your USDOT number or enter details manually";
          if (d.manual && !/^\d{5,8}$/.test(d.dot)) e.dot = "Enter a valid USDOT number";
          if (d.manual && !d.legalName.trim()) e.legalName = "Legal name is required";
        } else if (!d.legalName.trim()) e.legalName = "Enter the business name you'll register";
      }
      if (s === 2) {
        if (!d.requestType) e.requestType = "Select what you need";
        if (!d.authorities.length) e.authorities = "Select at least one authority type";
        if ((d.requestType === "reinstate" || d.requestType === "transfer") && !d.existingMc.trim()) e.existingMc = "Enter the existing MC number";
      }
      if (s === 3) {
        if (!d.insuranceStatus) e.insuranceStatus = "Tell us where you are with insurance";
        if (!d.cargoType) e.cargoType = "Select what you'll transport";
        if (d.needBoc3 === null) e.needBoc3 = "Please answer";
        if (d.needUcr === null) e.needUcr = "Please answer";
      }
      return e;
    },
    buildSummary: (d) => ({
      "USDOT": d.hasDot ? d.dot : "Needs new USDOT",
      "Legal name": d.carrier?.legalName || d.legalName,
      "Request": d.requestType,
      "Authorities": d.authorities.map((a) => AUTHORITIES.find((x) => x.id === a)?.title || a).join(", "),
      "Existing MC": d.existingMc,
      "Insurance": d.insuranceStatus + (d.insuranceCompany ? ` (${d.insuranceCompany})` : ""),
      "Cargo": d.cargoType,
      "BOC-3 needed": d.needBoc3 ? "Yes" : "No",
      "UCR needed": d.needUcr ? "Yes" : "No",
      "Target start": d.startDate,
      "Est. total": formatUSD(total(d)),
      "Notes": d.notes,
    }),
  });

  const d = w.data;
  if (w.result) {
    return (
      <SuccessScreen
        result={w.result}
        serviceLabel="Operating Authority"
        email={w.contact.email}
        nextSteps={[
          "A specialist confirms the authority types and fees with you, then sends a secure payment link.",
          "We file your OP-1 application; FMCSA issues your MC number immediately (pending status).",
          "Your insurer files the BMC-91/91X (or BMC-84 bond for brokers) and we file your BOC-3 process agents.",
          "After the 21-day protest period your authority becomes ACTIVE. We'll send the certificate.",
        ]}
      />
    );
  }

  const toggle = (id: string) => w.update("authorities", d.authorities.includes(id) ? d.authorities.filter((x) => x !== id) : [...d.authorities, id]);
  const gov = d.authorities.length * pricing.authorityGovernmentFee;

  return (
    <FormPage
      title="Operating Authority (MC Number)"
      subtitle="Get, reinstate or add interstate operating authority to your USDOT number."
      steps={STEPS}
      step={w.step}
      onExit={onExit}
      badge="FMCSA OP-1"
      aside={
        <>
          <CarrierCard data={d.carrier} dot={d.dot} />
          <div className="bg-amber/10 border border-amber/20 rounded-3xl p-5 text-sm space-y-1.5">
            <h3 className="font-black text-navy mb-2">Fee estimate</h3>
            <div className="flex justify-between"><span className="text-gray-600">{d.authorities.length} × FMCSA fee</span><span className="font-bold">{formatUSD(gov)}</span></div>
            <div className="flex justify-between"><span className="text-gray-600">Filing service</span><span className="font-bold">{formatUSD(pricing.authorityServiceFee)}</span></div>
            {d.needBoc3 && <div className="flex justify-between"><span className="text-gray-600">BOC-3 process agent</span><span className="font-bold">{formatUSD(pricing.boc3Fee)}</span></div>}
            <div className="flex justify-between pt-2 border-t border-amber/20 text-base"><span className="font-bold">Total</span><span className="font-black">{formatUSD(total(d))}</span></div>
            <p className="text-[11px] text-gray-500 pt-1">FMCSA fees are non-refundable once filed. Insurance premiums are separate.</p>
          </div>
        </>
      }
    >
      {w.step === 1 && (
        <div className="space-y-6">
          <SectionTitle step={1} title="Do you already have a USDOT number?" subtitle="Operating authority is attached to a USDOT number. If you don't have one yet we'll file both together." />
          <YesNo label="I have an active USDOT number" value={d.hasDot} onChange={(v) => w.patch({ hasDot: v, carrier: null, manual: false })} />
          <FieldError error={w.errors.hasDot} />
          {d.hasDot && (
            <>
              <CarrierLookup value={dotInput} onChange={setDotInput} allowMc={false} autoRun={Boolean(prefilledDot)} onFound={(c, manual) => (c ? w.patch({ carrier: c, manual: false, dot: c.usdotNumber, legalName: c.legalName }) : w.patch({ carrier: null, manual, dot: dotInput }))} />
              <FieldError error={w.errors.lookup} />
              {d.manual && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <TextInput label="USDOT number" required inputMode="numeric" value={d.dot} onChange={(e) => w.update("dot", e.target.value.replace(/\D/g, "").slice(0, 8))} error={w.errors.dot} />
                  <TextInput label="Legal business name" required value={d.legalName} onChange={(e) => w.update("legalName", e.target.value)} error={w.errors.legalName} />
                </div>
              )}
              {d.carrier?.mcNumber && <InfoNote tone="blue">FMCSA already shows <strong>{d.carrier.mcNumber}</strong> on this USDOT. If you're reinstating or adding a new authority type, continue – otherwise you may already be set.</InfoNote>}
            </>
          )}
          {d.hasDot === false && (
            <InfoNote tone="blue">
              <p className="mb-3">No problem – we'll register your USDOT number and operating authority together in one application.</p>
              <TextInput label="Legal business name" required value={d.legalName} onChange={(e) => w.update("legalName", e.target.value)} error={w.errors.legalName} placeholder="As registered with the IRS" />
              <p className="mt-2 text-xs">After you submit, we'll collect the remaining USDOT details (EIN, address, fleet) by phone or the <a href="#/usdot/apply" className="underline font-bold">USDOT form</a>.</p>
            </InfoNote>
          )}
        </div>
      )}

      {w.step === 2 && (
        <div className="space-y-8">
          <section>
            <SectionTitle step={2} title="What do you need?" />
            <OptionCards
              value={d.requestType}
              onChange={(v) => w.update("requestType", v)}
              options={[
                { id: "new", title: "New authority", description: "First-time MC number", icon: <Plus className="w-5 h-5" /> },
                { id: "add", title: "Add authority type", description: "e.g. add broker to existing carrier", icon: <Plus className="w-5 h-5" /> },
                { id: "reinstate", title: "Reinstate", description: "Authority revoked or inactive", icon: <RotateCcw className="w-5 h-5" /> },
                { id: "transfer", title: "Transfer / name change", description: "Change of ownership or legal name", icon: <ArrowLeftRight className="w-5 h-5" /> },
              ]}
            />
            <FieldError error={w.errors.requestType} />
            {(d.requestType === "reinstate" || d.requestType === "transfer") && (
              <TextInput label="Existing MC number" required value={d.existingMc} onChange={(e) => w.update("existingMc", e.target.value)} error={w.errors.existingMc} placeholder="MC-123456" wrapperClassName="mt-4 sm:w-1/2" />
            )}
            {d.requestType === "reinstate" && <InfoNote tone="blue">Reinstatement carries an $80 FMCSA fee per authority instead of $300 and usually requires updated insurance and BOC-3 filings. We'll confirm the exact total.</InfoNote>}
          </section>
          <section>
            <SectionTitle title="Authority type(s)" subtitle="Select all that apply. Each type is a separate FMCSA filing fee." />
            <OptionCards multiple values={d.authorities} onChange={toggle} options={AUTHORITIES} />
            <FieldError error={w.errors.authorities} />
          </section>
        </div>
      )}

      {w.step === 3 && (
        <div className="space-y-8">
          <section>
            <SectionTitle step={3} title="Insurance" subtitle="FMCSA won't activate your authority until your insurer files proof of coverage (BMC-91/91X, or a BMC-84/85 bond for brokers)." />
            <OptionCards
              columns={1}
              value={d.insuranceStatus}
              onChange={(v) => w.update("insuranceStatus", v)}
              options={[
                { id: "have", title: "I already have a policy / bond", description: "Your agent will file the BMC form once the MC is issued" },
                { id: "quoting", title: "I'm getting quotes", description: "We'll tell you exactly what limits to ask for" },
                { id: "need-help", title: "I need help finding insurance", description: "We can refer you to carriers who work with new authorities" },
              ]}
            />
            <FieldError error={w.errors.insuranceStatus} />
            {d.insuranceStatus === "have" && <TextInput label="Insurance company / agent" value={d.insuranceCompany} onChange={(e) => w.update("insuranceCompany", e.target.value)} wrapperClassName="mt-4 sm:w-2/3" />}
          </section>
          <section>
            <SectionTitle title="What will you transport?" subtitle="Determines the minimum liability limit FMCSA requires." />
            <OptionCards
              value={d.cargoType}
              onChange={(v) => w.update("cargoType", v)}
              options={[
                { id: "general", title: "General freight (non-hazmat)", badge: "$750,000 minimum" },
                { id: "hhg", title: "Household goods", badge: "$750,000 + cargo $5,000/vehicle" },
                { id: "hazmat", title: "Hazardous materials", badge: "$1,000,000 – $5,000,000" },
                { id: "passengers", title: "Passengers", badge: "$1,500,000 – $5,000,000" },
                { id: "other", title: "Broker / freight forwarder", badge: "$75,000 bond or trust" },
              ]}
            />
            <FieldError error={w.errors.cargoType} />
          </section>
          <section className="space-y-3">
            <SectionTitle title="Related filings" subtitle="Both are required before your authority goes active." />
            <YesNo label="Include BOC-3 process agent filing?" hint={`Blanket coverage in all 50 states – ${formatUSD(pricing.boc3Fee)}`} value={d.needBoc3} onChange={(v) => w.update("needBoc3", v)} />
            <FieldError error={w.errors.needBoc3} />
            <YesNo label="Include UCR registration?" hint="Annual fee based on fleet size; we'll quote it separately" value={d.needUcr} onChange={(v) => w.update("needUcr", v)} />
            <FieldError error={w.errors.needUcr} />
            <TextInput label="When do you want to start operating?" type="date" value={d.startDate} onChange={(e) => w.update("startDate", e.target.value)} wrapperClassName="sm:w-1/2" />
          </section>
        </div>
      )}

      {w.step === 4 && <ContactFields value={w.contact} onChange={w.setContact} errors={w.errors} extra={<TextInput label="Notes (optional)" value={d.notes} onChange={(e) => w.update("notes", e.target.value)} />} />}

      {w.step === 5 && (
        <>
          <ReviewStep
            contact={w.contact}
            consent={w.consent}
            onConsent={w.setConsent}
            consentError={w.errors.consent}
            fee={formatUSD(total(d))}
            feeNote={`${formatUSD(gov)} FMCSA + ${formatUSD(pricing.authorityServiceFee)} service${d.needBoc3 ? ` + ${formatUSD(pricing.boc3Fee)} BOC-3` : ""}`}
            groups={[
              { title: "Carrier", rows: [["USDOT", d.hasDot ? d.dot : "New – to be issued"], ["Legal name", d.carrier?.legalName || d.legalName], ["Request", d.requestType], ["Existing MC", d.existingMc]] },
              { title: "Authority", rows: [["Types", d.authorities.map((a) => AUTHORITIES.find((x) => x.id === a)?.title || a)], ["Cargo", d.cargoType], ["Insurance", d.insuranceStatus], ["BOC-3 / UCR", `${d.needBoc3 ? "Yes" : "No"} / ${d.needUcr ? "Yes" : "No"}`], ["Start date", d.startDate]] },
            ]}
            extraNote={<Checkbox id="ins-ack" checked onChange={() => {}}>I understand my authority will not become active until insurance and BOC-3 filings are on file with FMCSA.</Checkbox>}
          />
          {w.submitError && <InfoNote tone="red">{w.submitError}</InfoNote>}
        </>
      )}

      <FormNav onBack={() => w.back(onExit)} onNext={w.next} isFirst={w.step === 1} isLast={w.step === STEPS.length} nextLabel={w.step === STEPS.length ? "Submit application" : "Continue"} loading={w.submitting} />
    </FormPage>
  );
}

function total(d: Data) {
  return d.authorities.length * pricing.authorityGovernmentFee + pricing.authorityServiceFee + (d.needBoc3 ? pricing.boc3Fee : 0);
}
