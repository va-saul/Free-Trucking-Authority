import { useState } from "react";
import { Truck, Package, RefreshCw, Plus } from "lucide-react";
import { useWizard } from "../../lib/useWizard";
import { FormPage, ContactFields, ReviewStep, SuccessScreen, CarrierLookup, CarrierCard } from "../ui/FormShell";
import { FormNav, OptionCards, TextInput, Select, YesNo, NumberStepper, SectionTitle, InfoNote, FieldError } from "../ui/Form";
import { CarrierData, parseAddress } from "../../services/dotService";
import { isZip, isEIN } from "../../services/submissionService";

const STEPS = ["Carrier", "Operation", "Vehicles", "Contact", "Review"];

const initial = {
  dot: "",
  carrier: null as CarrierData | null,
  manual: false,
  legalName: "",
  ein: "",
  caAddress: "", caCity: "", caZip: "",
  hasCaAddress: null as boolean | null,
  requestType: "" as "" | "new-ca" | "new-mcp" | "renew-mcp" | "update",
  existingCa: "",
  carrierType: "" as "" | "for-hire" | "private",
  operatesInterstate: null as boolean | null,
  hazmat: null as boolean | null,
  hhg: null as boolean | null,
  vehicleCount: 1,
  over10k: null as boolean | null,
  hasWorkersComp: "" as "" | "yes" | "exempt" | "unsure",
  hasInsurance: null as boolean | null,
  enrolledEpn: null as boolean | null,
  enrolledDrugProgram: null as boolean | null,
  notes: "",
};
type Data = typeof initial;

export default function CANumberForm({ onExit }: { onExit: () => void }) {
  const [dotInput, setDotInput] = useState("");
  const w = useWizard<Data>({
    service: "ca-number",
    serviceLabel: "California CA Number / Motor Carrier Permit",
    totalSteps: STEPS.length,
    initialData: initial,
    contactStep: 4,
    validateStep: (s, d) => {
      const e: Record<string, string> = {};
      if (s === 1) {
        if (!d.carrier && !d.manual) e.lookup = "A USDOT number is required before CHP will issue a CA number";
        if (d.manual && !/^\d{5,8}$/.test(d.dot)) e.dot = "Enter a valid USDOT number";
        if (d.manual && !d.legalName.trim()) e.legalName = "Legal name is required";
        if (!isEIN(d.ein)) e.ein = "Enter a valid EIN – CHP uses it to prevent duplicate CA numbers";
        if (d.hasCaAddress === null) e.hasCaAddress = "Please answer";
        if (d.hasCaAddress) {
          if (!d.caAddress.trim()) e.caAddress = "Required";
          if (!d.caCity.trim()) e.caCity = "Required";
          if (!isZip(d.caZip)) e.caZip = "Valid ZIP required";
        }
      }
      if (s === 2) {
        if (!d.requestType) e.requestType = "Select what you need";
        if ((d.requestType === "renew-mcp" || d.requestType === "update") && !d.existingCa.trim()) e.existingCa = "Enter your existing CA number";
        if (!d.carrierType) e.carrierType = "Select carrier type";
        if (d.operatesInterstate === null) e.operatesInterstate = "Please answer";
        if (d.hazmat === null) e.hazmat = "Please answer";
        if (d.hhg === null) e.hhg = "Please answer";
      }
      if (s === 3) {
        if (d.vehicleCount < 1) e.vehicleCount = "Enter at least one vehicle";
        if (d.over10k === null) e.over10k = "Please answer";
        if (!d.hasWorkersComp) e.hasWorkersComp = "Please answer";
        if (d.hasInsurance === null) e.hasInsurance = "Please answer";
      }
      return e;
    },
    buildSummary: (d) => ({
      "USDOT": d.dot,
      "Legal name": d.carrier?.legalName || d.legalName,
      "EIN": `••••${d.ein.replace(/\D/g, "").slice(-4)}`,
      "CA address": d.hasCaAddress ? `${d.caAddress}, ${d.caCity}, CA ${d.caZip}` : "None (out-of-state carrier)",
      "Request": d.requestType,
      "Existing CA #": d.existingCa,
      "Carrier type": d.carrierType,
      "Interstate": d.operatesInterstate ? "Yes" : "No",
      "Hazmat / HHG": `${d.hazmat ? "Yes" : "No"} / ${d.hhg ? "Yes" : "No"}`,
      "Vehicles": String(d.vehicleCount),
      "Over 10,001 lbs": d.over10k ? "Yes" : "No",
      "Workers' comp": d.hasWorkersComp,
      "Insurance in place": d.hasInsurance ? "Yes" : "No",
      "EPN enrolled": d.enrolledEpn === null ? "" : d.enrolledEpn ? "Yes" : "No",
      "Drug program": d.enrolledDrugProgram === null ? "" : d.enrolledDrugProgram ? "Yes" : "No",
      "Notes": d.notes,
    }),
  });

  const d = w.data;
  if (w.result) {
    return (
      <SuccessScreen
        result={w.result}
        serviceLabel="CA Number / MCP"
        email={w.contact.email}
        nextSteps={[
          "A specialist prepares your CHP Motor Carrier Profile (CHP 362) and calls you to confirm the details.",
          "We request your CA number from CHP – typically issued within 1–3 business days.",
          d.requestType === "new-ca" ? "If you also need the DMV Motor Carrier Permit we'll send the vehicle list template and fee quote next." : "We file the DMV MCP application (MC 706 M) with proof of insurance and workers' comp status.",
          "Your CA number and permit documents are emailed to you. Display the CA# on both sides of every vehicle.",
        ]}
      />
    );
  }

  return (
    <FormPage
      title="California CA Number & Motor Carrier Permit"
      subtitle="CHP issues the CA number; the DMV issues the Motor Carrier Permit (MCP). Most California operators need both."
      steps={STEPS}
      step={w.step}
      onExit={onExit}
      badge="California"
      aside={
        <>
          <CarrierCard data={d.carrier} dot={d.dot} />
          <InfoNote tone="blue">
            <strong>Who needs it?</strong> Anyone paid to haul property in California (any vehicle size), any vehicle 10,001+ lbs GVWR, hazmat, or combinations over 40 ft.
          </InfoNote>
        </>
      }
    >
      {w.step === 1 && (
        <div className="space-y-8">
          <section className="space-y-4">
            <SectionTitle step={1} title="USDOT number" subtitle="CHP requires a USDOT number before it will issue a CA number." />
            <CarrierLookup
              value={dotInput}
              onChange={setDotInput}
              allowMc={false}
              onFound={(c, manual) => {
                if (c) {
                  const a = parseAddress(c.physicalAddress);
                  w.patch({ carrier: c, manual: false, dot: c.usdotNumber, legalName: c.legalName, ...(a.state === "CA" ? { hasCaAddress: true, caAddress: a.street, caCity: a.city, caZip: a.zip } : {}) });
                } else w.patch({ carrier: null, manual, dot: dotInput });
              }}
            />
            <FieldError error={w.errors.lookup} />
            <p className="text-xs text-gray-500">Don't have a USDOT number yet? <a href="#/usdot/apply" className="text-amber font-bold underline">Register one first</a> – we can do both.</p>
            {d.manual && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TextInput label="USDOT number" required inputMode="numeric" value={d.dot} onChange={(e) => w.update("dot", e.target.value.replace(/\D/g, "").slice(0, 8))} error={w.errors.dot} />
                <TextInput label="Legal business name" required value={d.legalName} onChange={(e) => w.update("legalName", e.target.value)} error={w.errors.legalName} />
              </div>
            )}
            <TextInput label="Federal EIN" required inputMode="numeric" hint="CHP uses the EIN to ensure only one CA number per business" value={d.ein} onChange={(e) => w.update("ein", e.target.value.replace(/[^\d-]/g, "").slice(0, 10))} error={w.errors.ein} placeholder="XX-XXXXXXX" wrapperClassName="sm:w-1/2" />
          </section>
          <section className="space-y-4">
            <SectionTitle title="California business address" />
            <YesNo label="Do you have a California terminal or business address?" hint="Out-of-state carriers can still get a CA number." value={d.hasCaAddress} onChange={(v) => w.update("hasCaAddress", v)} />
            <FieldError error={w.errors.hasCaAddress} />
            {d.hasCaAddress && (
              <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
                <TextInput label="Street address" required value={d.caAddress} onChange={(e) => w.update("caAddress", e.target.value)} error={w.errors.caAddress} wrapperClassName="sm:col-span-6" />
                <TextInput label="City" required value={d.caCity} onChange={(e) => w.update("caCity", e.target.value)} error={w.errors.caCity} wrapperClassName="sm:col-span-4" />
                <TextInput label="ZIP" required inputMode="numeric" value={d.caZip} onChange={(e) => w.update("caZip", e.target.value.replace(/[^\d-]/g, "").slice(0, 10))} error={w.errors.caZip} wrapperClassName="sm:col-span-2" />
              </div>
            )}
          </section>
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
                { id: "new-ca", title: "New CA number", description: "First time operating in California", icon: <Plus className="w-5 h-5" /> },
                { id: "new-mcp", title: "CA number + Motor Carrier Permit", description: "Full setup to haul property for hire", icon: <Truck className="w-5 h-5" /> },
                { id: "renew-mcp", title: "Renew MCP", description: "Annual permit renewal", icon: <RefreshCw className="w-5 h-5" /> },
                { id: "update", title: "Update CA profile", description: "Address, vehicles or ownership change", icon: <Package className="w-5 h-5" /> },
              ]}
            />
            <FieldError error={w.errors.requestType} />
            {(d.requestType === "renew-mcp" || d.requestType === "update") && (
              <TextInput label="Existing CA number" required value={d.existingCa} onChange={(e) => w.update("existingCa", e.target.value.replace(/\D/g, "").slice(0, 7))} error={w.errors.existingCa} placeholder="e.g. 0123456" wrapperClassName="mt-4 sm:w-1/2" />
            )}
          </section>
          <section className="space-y-3">
            <SectionTitle title="Operation" />
            <OptionCards
              value={d.carrierType}
              onChange={(v) => w.update("carrierType", v)}
              options={[
                { id: "for-hire", title: "For-hire", description: "Paid to transport others' property" },
                { id: "private", title: "Private", description: "Transporting your own goods" },
              ]}
            />
            <FieldError error={w.errors.carrierType} />
            <YesNo label="Do you also operate outside California (interstate)?" value={d.operatesInterstate} onChange={(v) => w.update("operatesInterstate", v)} />
            <FieldError error={w.errors.operatesInterstate} />
            <YesNo label="Do you transport hazardous materials?" value={d.hazmat} onChange={(v) => w.update("hazmat", v)} />
            <FieldError error={w.errors.hazmat} />
            <YesNo label="Do you transport household goods (moving)?" hint="Household goods movers are permitted by the CPUC/BHGS instead of a standard MCP." value={d.hhg} onChange={(v) => w.update("hhg", v)} />
            <FieldError error={w.errors.hhg} />
          </section>
        </div>
      )}

      {w.step === 3 && (
        <div className="space-y-6">
          <SectionTitle step={3} title="Vehicles & compliance" subtitle="The DMV MCP fee is based on fleet size. We'll collect VINs and plate numbers after you submit." />
          <NumberStepper label="Vehicles operated in California" hint="Power units only (no trailers)" value={d.vehicleCount} onChange={(v) => w.update("vehicleCount", v)} min={1} />
          <FieldError error={w.errors.vehicleCount} />
          <YesNo label="Is any vehicle over 10,001 lbs GVWR?" value={d.over10k} onChange={(v) => w.update("over10k", v)} />
          <FieldError error={w.errors.over10k} />
          <Select label="Workers' compensation coverage" required value={d.hasWorkersComp} onChange={(e) => w.update("hasWorkersComp", e.target.value as Data["hasWorkersComp"])} error={w.errors.hasWorkersComp} options={[
            { value: "yes", label: "Yes – I have a policy" }, { value: "exempt", label: "Exempt – no employees" }, { value: "unsure", label: "Not sure" },
          ]} hint="DMV requires proof of coverage or a signed exemption" wrapperClassName="sm:w-2/3" />
          <YesNo label="Do you have liability insurance meeting California minimums?" hint="$750,000 for most property carriers; your insurer files the MCP-65 with DMV." value={d.hasInsurance} onChange={(v) => w.update("hasInsurance", v)} />
          <FieldError error={w.errors.hasInsurance} />
          <YesNo label="Enrolled in the DMV Employer Pull Notice (EPN) program?" hint="Required if you employ drivers." value={d.enrolledEpn} onChange={(v) => w.update("enrolledEpn", v)} />
          <YesNo label="Enrolled in a DOT drug & alcohol testing program?" hint="Required for CDL drivers." value={d.enrolledDrugProgram} onChange={(v) => w.update("enrolledDrugProgram", v)} />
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
            fee="Quote"
            feeNote="DMV MCP fees vary by fleet size; we'll confirm before payment"
            groups={[
              { title: "Carrier", rows: [["USDOT", d.dot], ["Legal name", d.carrier?.legalName || d.legalName], ["EIN", `••••${d.ein.replace(/\D/g, "").slice(-4)}`], ["CA address", d.hasCaAddress ? `${d.caAddress}, ${d.caCity} ${d.caZip}` : "None"]] },
              { title: "Operation", rows: [["Request", d.requestType], ["Existing CA #", d.existingCa], ["Type", d.carrierType], ["Interstate", d.operatesInterstate ? "Yes" : "No"], ["Hazmat / HHG", `${d.hazmat ? "Yes" : "No"} / ${d.hhg ? "Yes" : "No"}`]] },
              { title: "Vehicles & compliance", rows: [["Vehicles", String(d.vehicleCount)], ["Over 10,001 lbs", d.over10k ? "Yes" : "No"], ["Workers' comp", d.hasWorkersComp], ["Insurance", d.hasInsurance ? "Yes" : "No"], ["EPN / Drug program", `${d.enrolledEpn ? "Yes" : "No"} / ${d.enrolledDrugProgram ? "Yes" : "No"}`]] },
            ]}
          />
          {w.submitError && <InfoNote tone="red">{w.submitError}</InfoNote>}
        </>
      )}

      <FormNav onBack={() => w.back(onExit)} onNext={w.next} isFirst={w.step === 1} isLast={w.step === STEPS.length} nextLabel={w.step === STEPS.length ? "Submit request" : "Continue"} loading={w.submitting} />
    </FormPage>
  );
}
