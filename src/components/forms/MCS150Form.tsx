import { useState } from "react";
import { RefreshCw, MapPin, Tag, Truck, Power, PowerOff, AlertTriangle, ShieldAlert } from "lucide-react";
import { useWizard } from "../../lib/useWizard";
import { FormPage, ContactFields, ReviewStep, SuccessScreen, CarrierLookup, CarrierCard } from "../ui/FormShell";
import { FormNav, OptionCards, TextInput, Select, YesNo, NumberStepper, SectionTitle, InfoNote, FieldError, Checkbox } from "../ui/Form";
import { US_STATES } from "../../data/usStates";
import { CarrierData, parseAddress } from "../../services/dotService";
import { isZip, isEIN, isSSN } from "../../services/submissionService";
import { pricing, formatUSD } from "../../config/site";

const STEPS = ["Carrier", "Reason", "Updates", "Contact", "Review"];

const REASONS = [
  { id: "biennial", title: "Biennial update", description: "Required every 2 years even if nothing changed", icon: <RefreshCw className="w-5 h-5" /> },
  { id: "address", title: "Address change", description: "Physical or mailing address", icon: <MapPin className="w-5 h-5" /> },
  { id: "name", title: "Name change", description: "Legal name or DBA (may require documents)", icon: <Tag className="w-5 h-5" /> },
  { id: "fleet", title: "Fleet / driver change", description: "Added or removed vehicles or drivers", icon: <Truck className="w-5 h-5" /> },
  { id: "reactivate", title: "Reactivate USDOT", description: "Number is inactive / deactivated", icon: <Power className="w-5 h-5" /> },
  { id: "deactivate", title: "Deactivate / out of business", description: "Notify FMCSA you stopped operating", icon: <PowerOff className="w-5 h-5" /> },
  { id: "hazmat", title: "Become a hazmat carrier", description: "Start hauling placardable hazmat", icon: <AlertTriangle className="w-5 h-5" /> },
  { id: "reapply", title: "Reapply after new-entrant revocation", description: "Authority revoked for failed audit", icon: <ShieldAlert className="w-5 h-5" /> },
];

const initial = {
  dot: "",
  carrier: null as CarrierData | null,
  manual: false,
  legalName: "",
  reasons: [] as string[],
  // identity verification (FMCSA requires EIN/SSN on file to authenticate the change)
  taxIdType: "ein" as "ein" | "ssn",
  taxId: "",
  // updates
  newLegalName: "", newDba: "",
  address: "", city: "", state: "", zip: "",
  mailingSame: true, mailAddress: "", mailCity: "", mailState: "", mailZip: "",
  businessPhone: "", businessEmail: "",
  straightTrucks: 0, tractors: 0, trailers: 0, buses: 0, vans: 0,
  driversTotal: 0, driversCdl: 0, driversInterstate: 0,
  mileage: "", mileageYear: String(new Date().getFullYear() - 1),
  hazmat: null as boolean | null,
  operation: "" as "" | "interstate" | "intrastate-hazmat" | "intrastate-nonhazmat",
  officerName: "", officerTitle: "",
  notes: "",
};
type Data = typeof initial;

export default function MCS150Form({ onExit, prefilledDot = "" }: { onExit: () => void; prefilledDot?: string }) {
  const [dotInput, setDotInput] = useState(prefilledDot);
  const w = useWizard<Data>({
    service: "mcs-150",
    serviceLabel: "MCS-150 Update",
    totalSteps: STEPS.length,
    initialData: { ...initial, dot: prefilledDot },
    contactStep: 4,
    validateStep: (s, d) => {
      const e: Record<string, string> = {};
      if (s === 1) {
        if (!d.carrier && !d.manual) e.lookup = "Look up your USDOT number or enter details manually";
        if (d.manual && !/^\d{5,8}$/.test(d.dot)) e.dot = "Enter a valid USDOT number";
        if (d.manual && !d.legalName.trim()) e.legalName = "Legal name is required";
        if (d.taxIdType === "ein" ? !isEIN(d.taxId) : !isSSN(d.taxId)) e.taxId = "FMCSA requires the EIN/SSN on file to authorize changes";
      }
      if (s === 2 && !d.reasons.length) e.reasons = "Select at least one reason";
      if (s === 3) {
        const deactivating = d.reasons.includes("deactivate");
        if (d.reasons.includes("name") && !d.newLegalName.trim() && !d.newDba.trim()) e.newLegalName = "Enter the new legal name or DBA";
        if (d.reasons.includes("address") || !d.address) {
          if (!d.address.trim()) e.address = "Street address is required";
          if (!d.city.trim()) e.city = "City is required";
          if (!d.state) e.state = "Select a state";
          if (!isZip(d.zip)) e.zip = "Enter a valid ZIP";
        }
        if (!deactivating) {
          if (!d.operation) e.operation = "Select operation type";
          if (d.hazmat === null) e.hazmat = "Please answer";
          if (d.straightTrucks + d.tractors + d.buses + d.vans === 0) e.fleet = "Enter at least one power unit";
          if (d.driversTotal < 1) e.driversTotal = "Enter number of drivers";
          if (!d.mileage) e.mileage = "Enter last year's total mileage (nearest 10,000 is fine)";
        }
        if (!d.officerName.trim()) e.officerName = "Required";
        if (!d.officerTitle.trim()) e.officerTitle = "Required";
      }
      return e;
    },
    buildSummary: (d) => ({
      "USDOT": d.dot,
      "Legal name": d.carrier?.legalName || d.legalName,
      "Reasons": d.reasons.map((r) => REASONS.find((x) => x.id === r)?.title || r).join(", "),
      "New name / DBA": [d.newLegalName, d.newDba].filter(Boolean).join(" / "),
      "Address": d.address ? `${d.address}, ${d.city}, ${d.state} ${d.zip}` : "",
      "Operation": d.operation,
      "Hazmat": d.hazmat === null ? "" : d.hazmat ? "Yes" : "No",
      "Power units": String(d.straightTrucks + d.tractors + d.buses + d.vans),
      "Trailers": String(d.trailers),
      "Drivers (CDL)": `${d.driversTotal} (${d.driversCdl})`,
      "Mileage": d.mileage ? `${d.mileage} (${d.mileageYear})` : "",
      "Official": `${d.officerName}, ${d.officerTitle}`,
      "Notes": d.notes,
    }),
  });

  const d = w.data;
  if (w.result) {
    return (
      <SuccessScreen
        result={w.result}
        serviceLabel="MCS-150 Update"
        email={w.contact.email}
        nextSteps={[
          "A specialist compares your answers with your current FMCSA record and flags anything that needs supporting documents (name changes need Articles + ID).",
          "You receive a secure payment link for the service fee.",
          "Your MCS-150 is filed and the FMCSA confirmation is emailed to you – usually within 1 business day.",
        ]}
      />
    );
  }

  const units = d.straightTrucks + d.tractors + d.buses + d.vans;
  const deactivating = d.reasons.includes("deactivate");
  const toggle = (id: string) => w.update("reasons", d.reasons.includes(id) ? d.reasons.filter((x) => x !== id) : [...d.reasons, id]);

  return (
    <FormPage
      title="MCS-150 Biennial Update"
      subtitle="Update, reactivate or deactivate your USDOT number. Missing your biennial deadline can mean fines of up to $1,000/day and deactivation."
      steps={STEPS}
      step={w.step}
      onExit={onExit}
      badge="Every 2 years"
      aside={<CarrierCard data={d.carrier} dot={d.dot} />}
    >
      {w.step === 1 && (
        <div className="space-y-8">
          <section className="space-y-4">
            <SectionTitle step={1} title="Your USDOT number" subtitle="We prefill your current record so you only change what's different." />
            <CarrierLookup
              value={dotInput}
              onChange={setDotInput}
              allowMc={false}
              autoRun={Boolean(prefilledDot)}
              onFound={(c, manual) => {
                if (c) {
                  const a = parseAddress(c.physicalAddress);
                  w.patch({
                    carrier: c, manual: false, dot: c.usdotNumber, legalName: c.legalName,
                    address: a.street, city: a.city, state: a.state, zip: a.zip,
                    businessPhone: c.phone, tractors: parseInt(c.powerUnits || "0", 10) || 0, driversTotal: parseInt(c.drivers || "0", 10) || 0,
                    mileage: c.mcs150Mileage?.replace(/\D/g, "") || "", mileageYear: c.mileageYear || String(new Date().getFullYear() - 1),
                  });
                } else w.patch({ carrier: null, manual, dot: dotInput });
              }}
            />
            <FieldError error={w.errors.lookup} />
            {d.manual && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TextInput label="USDOT number" required inputMode="numeric" value={d.dot} onChange={(e) => w.update("dot", e.target.value.replace(/\D/g, "").slice(0, 8))} error={w.errors.dot} />
                <TextInput label="Legal business name" required value={d.legalName} onChange={(e) => w.update("legalName", e.target.value)} error={w.errors.legalName} />
              </div>
            )}
            {d.carrier?.mcs150LastUpdate && <InfoNote tone="blue">FMCSA shows your last MCS-150 was filed on <strong>{d.carrier.mcs150LastUpdate}</strong>. Your biennial month is determined by the last two digits of your USDOT number.</InfoNote>}
          </section>
          <section className="space-y-4">
            <SectionTitle title="Identity verification" subtitle="FMCSA will only accept changes that match the tax ID on file for this USDOT number." />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-bold text-navy mb-1.5">Tax ID type</p>
                <div className="flex p-1 bg-gray-100 rounded-xl">
                  {(["ein", "ssn"] as const).map((t) => (
                    <button key={t} type="button" onClick={() => w.patch({ taxIdType: t, taxId: "" })} className={`flex-1 py-2 rounded-lg font-bold text-sm ${d.taxIdType === t ? "bg-white text-navy shadow-sm" : "text-gray-500"}`}>{t.toUpperCase()}</button>
                  ))}
                </div>
              </div>
              <TextInput label={d.taxIdType === "ein" ? "EIN on file" : "SSN on file"} required inputMode="numeric" value={d.taxId} onChange={(e) => w.update("taxId", e.target.value.replace(/[^\d-]/g, "").slice(0, 11))} error={w.errors.taxId} placeholder={d.taxIdType === "ein" ? "XX-XXXXXXX" : "XXX-XX-XXXX"} />
            </div>
          </section>
        </div>
      )}

      {w.step === 2 && (
        <div>
          <SectionTitle step={2} title="Why are you filing?" subtitle="Select every reason that applies." />
          <OptionCards multiple values={d.reasons} onChange={toggle} options={REASONS} />
          <FieldError error={w.errors.reasons} />
          {d.reasons.includes("name") && <InfoNote tone="blue">Legal name changes require a copy of your Articles of Organization/Incorporation (or IRS letter) and a photo ID of the company official. We'll request these after you submit.</InfoNote>}
          {deactivating && <InfoNote tone="red">Deactivating tells FMCSA you are no longer operating. Your USDOT number cannot be used until it is reactivated.</InfoNote>}
        </div>
      )}

      {w.step === 3 && (
        <div className="space-y-8">
          {d.reasons.includes("name") && (
            <section className="space-y-4">
              <SectionTitle step={3} title="New name" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TextInput label="New legal business name" value={d.newLegalName} onChange={(e) => w.update("newLegalName", e.target.value)} error={w.errors.newLegalName} hint={d.carrier?.legalName ? `Currently: ${d.carrier.legalName}` : undefined} />
                <TextInput label="New DBA" value={d.newDba} onChange={(e) => w.update("newDba", e.target.value)} />
              </div>
            </section>
          )}

          <section className="space-y-4">
            <SectionTitle step={d.reasons.includes("name") ? undefined : 3} title="Principal place of business" subtitle={d.reasons.includes("address") ? "Enter the NEW address." : "Confirm or correct your current address."} />
            <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
              <TextInput label="Street address" required value={d.address} onChange={(e) => w.update("address", e.target.value)} error={w.errors.address} wrapperClassName="sm:col-span-6" />
              <TextInput label="City" required value={d.city} onChange={(e) => w.update("city", e.target.value)} error={w.errors.city} wrapperClassName="sm:col-span-3" />
              <Select label="State" required value={d.state} onChange={(e) => w.update("state", e.target.value)} error={w.errors.state} options={US_STATES} wrapperClassName="sm:col-span-2" />
              <TextInput label="ZIP" required inputMode="numeric" value={d.zip} onChange={(e) => w.update("zip", e.target.value.replace(/[^\d-]/g, "").slice(0, 10))} error={w.errors.zip} wrapperClassName="sm:col-span-1" />
            </div>
            <Checkbox id="mailSame" checked={d.mailingSame} onChange={(v) => w.update("mailingSame", v)}>Mailing address is the same</Checkbox>
            {!d.mailingSame && (
              <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
                <TextInput label="Mailing address" value={d.mailAddress} onChange={(e) => w.update("mailAddress", e.target.value)} wrapperClassName="sm:col-span-6" />
                <TextInput label="City" value={d.mailCity} onChange={(e) => w.update("mailCity", e.target.value)} wrapperClassName="sm:col-span-3" />
                <Select label="State" value={d.mailState} onChange={(e) => w.update("mailState", e.target.value)} options={US_STATES} wrapperClassName="sm:col-span-2" />
                <TextInput label="ZIP" value={d.mailZip} onChange={(e) => w.update("mailZip", e.target.value)} wrapperClassName="sm:col-span-1" />
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextInput label="Business phone" type="tel" value={d.businessPhone} onChange={(e) => w.update("businessPhone", e.target.value)} />
              <TextInput label="Business email" type="email" value={d.businessEmail} onChange={(e) => w.update("businessEmail", e.target.value)} />
            </div>
          </section>

          {!deactivating && (
            <>
              <section className="space-y-3">
                <SectionTitle title="Operation" />
                <Select label="Operation classification" required value={d.operation} onChange={(e) => w.update("operation", e.target.value as Data["operation"])} error={w.errors.operation} options={[
                  { value: "interstate", label: "Interstate" }, { value: "intrastate-hazmat", label: "Intrastate – Hazmat" }, { value: "intrastate-nonhazmat", label: "Intrastate – Non-Hazmat" },
                ]} wrapperClassName="sm:w-1/2" />
                <YesNo label="Do you haul placardable hazardous materials?" value={d.hazmat} onChange={(v) => w.update("hazmat", v)} />
                <FieldError error={w.errors.hazmat} />
              </section>

              <section className="space-y-3">
                <SectionTitle title="Current fleet" subtitle="Owned + term-leased + trip-leased vehicles operated on an average day." />
                <NumberStepper label="Straight trucks" value={d.straightTrucks} onChange={(v) => w.update("straightTrucks", v)} />
                <NumberStepper label="Truck tractors" value={d.tractors} onChange={(v) => w.update("tractors", v)} />
                <NumberStepper label="Trailers" value={d.trailers} onChange={(v) => w.update("trailers", v)} />
                <NumberStepper label="Buses / motorcoaches" value={d.buses} onChange={(v) => w.update("buses", v)} />
                <NumberStepper label="Vans / limos / mini-buses" value={d.vans} onChange={(v) => w.update("vans", v)} />
                <FieldError error={w.errors.fleet} />
              </section>

              <section className="space-y-3">
                <SectionTitle title="Drivers & mileage" />
                <NumberStepper label="Total drivers" value={d.driversTotal} onChange={(v) => w.update("driversTotal", v)} />
                <FieldError error={w.errors.driversTotal} />
                <NumberStepper label="CDL drivers" value={d.driversCdl} onChange={(v) => w.update("driversCdl", v)} />
                <NumberStepper label="Drivers beyond 100 air-miles" value={d.driversInterstate} onChange={(v) => w.update("driversInterstate", v)} />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <TextInput label="Total carrier mileage" required inputMode="numeric" hint="All vehicles combined, previous calendar year" value={d.mileage} onChange={(e) => w.update("mileage", e.target.value.replace(/\D/g, "").slice(0, 9))} error={w.errors.mileage} placeholder="e.g. 120000" />
                  <Select label="Mileage year" value={d.mileageYear} onChange={(e) => w.update("mileageYear", e.target.value)} options={[1, 2].map((n) => ({ value: String(new Date().getFullYear() - n), label: String(new Date().getFullYear() - n) }))} placeholder="" />
                </div>
              </section>
            </>
          )}

          <section className="space-y-4">
            <SectionTitle title="Certifying official" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextInput label="Full name" required value={d.officerName} onChange={(e) => w.update("officerName", e.target.value)} error={w.errors.officerName} />
              <TextInput label="Title" required value={d.officerTitle} onChange={(e) => w.update("officerTitle", e.target.value)} error={w.errors.officerTitle} placeholder="Owner, Member, President…" />
            </div>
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
            fee={formatUSD(pricing.mcs150Fee)}
            feeNote="Service fee (FMCSA does not charge for MCS-150)"
            groups={[
              { title: "Carrier", rows: [["USDOT", d.dot], ["Legal name", d.carrier?.legalName || d.legalName], ["Reasons", d.reasons.map((r) => REASONS.find((x) => x.id === r)?.title || r)]] },
              { title: "Updated record", rows: [["New name", [d.newLegalName, d.newDba].filter(Boolean).join(" / ")], ["Address", `${d.address}, ${d.city}, ${d.state} ${d.zip}`], ["Operation", d.operation], ["Power units", String(units)], ["Drivers", `${d.driversTotal} (${d.driversCdl} CDL)`], ["Mileage", d.mileage ? `${Number(d.mileage).toLocaleString()} (${d.mileageYear})` : ""]] },
            ]}
          />
          {w.submitError && <InfoNote tone="red">{w.submitError}</InfoNote>}
        </>
      )}

      <FormNav onBack={() => w.back(onExit)} onNext={w.next} isFirst={w.step === 1} isLast={w.step === STEPS.length} nextLabel={w.step === STEPS.length ? "Submit update" : "Continue"} loading={w.submitting} />
    </FormPage>
  );
}
