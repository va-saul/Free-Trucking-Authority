import { User, Building2, Shield, Briefcase, Truck, Bus, Package, Handshake } from "lucide-react";
import { useWizard } from "../../lib/useWizard";
import { FormPage, ContactFields, ReviewStep, SuccessScreen } from "../ui/FormShell";
import { FormNav, OptionCards, TextInput, Select, YesNo, NumberStepper, SectionTitle, InfoNote, Checkbox, FieldLabel, FieldError } from "../ui/Form";
import { US_STATES, CARGO_CLASSIFICATIONS } from "../../data/usStates";
import { isEIN, isSSN, isZip } from "../../services/submissionService";
import { pricing, formatUSD } from "../../config/site";

const STEPS = ["Business", "Operation", "Fleet", "Contact", "Review"];

const initial = {
  entityType: "" as "" | "sole" | "llc" | "corp" | "partnership" | "other",
  legalName: "",
  dba: "",
  taxIdType: "ein" as "ein" | "ssn",
  taxId: "",
  hasExistingDot: null as boolean | null,
  existingDot: "",
  address: "", city: "", state: "", zip: "",
  mailingSame: true,
  mailAddress: "", mailCity: "", mailState: "", mailZip: "",
  businessPhone: "",
  // operation
  operationTypes: [] as string[],        // interstate / intrastate-hazmat / intrastate-nonhazmat
  carrierRoles: [] as string[],          // for-hire property / private property / passengers / broker / freight forwarder / shipper hazmat
  needsAuthority: null as boolean | null,
  cargo: [] as string[],
  hazmat: null as boolean | null,
  passengers: null as boolean | null,
  passengerCapacity: "",
  // fleet
  straightTrucks: 0, tractors: 0, trailers: 0, buses: 0, vans: 0,
  ownedUnits: null as boolean | null,
  gvwrOver26k: null as boolean | null,
  driversTotal: 0, driversCdl: 0, driversInterstate: 0,
  estMileage: "",
  // officer
  officerName: "", officerTitle: "",
  notes: "",
};
type Data = typeof initial;

export default function USDOTForm({ onExit }: { onExit: () => void }) {
  const w = useWizard<Data>({
    service: "usdot",
    serviceLabel: "New USDOT Number Registration",
    totalSteps: STEPS.length,
    initialData: initial,
    contactStep: 4,
    validateStep: (s, d) => {
      const e: Record<string, string> = {};
      if (s === 1) {
        if (!d.entityType) e.entityType = "Select your business structure";
        if (!d.legalName.trim()) e.legalName = "Legal business name is required";
        if (d.taxIdType === "ein" ? !isEIN(d.taxId) : !isSSN(d.taxId)) e.taxId = d.taxIdType === "ein" ? "Enter a valid EIN (XX-XXXXXXX)" : "Enter a valid SSN (XXX-XX-XXXX)";
        if (d.hasExistingDot === null) e.hasExistingDot = "Please answer";
        if (d.hasExistingDot && !/^\d{5,8}$/.test(d.existingDot)) e.existingDot = "Enter your existing USDOT number";
        if (!d.address.trim()) e.address = "Street address is required";
        if (!d.city.trim()) e.city = "City is required";
        if (!d.state) e.state = "Select a state";
        if (!isZip(d.zip)) e.zip = "Enter a valid ZIP";
        if (!d.mailingSame) {
          if (!d.mailAddress.trim()) e.mailAddress = "Required";
          if (!d.mailCity.trim()) e.mailCity = "Required";
          if (!d.mailState) e.mailState = "Required";
          if (!isZip(d.mailZip)) e.mailZip = "Valid ZIP required";
        }
      }
      if (s === 2) {
        if (!d.operationTypes.length) e.operationTypes = "Select at least one";
        if (!d.carrierRoles.length) e.carrierRoles = "Select at least one";
        if (d.hazmat === null) e.hazmat = "Please answer";
        if (d.passengers === null) e.passengers = "Please answer";
        if (d.passengers && !d.passengerCapacity) e.passengerCapacity = "Select seating capacity";
        if (!d.cargo.length && !d.passengers && !d.carrierRoles.includes("broker")) e.cargo = "Select the cargo you haul";
      }
      if (s === 3) {
        const units = d.straightTrucks + d.tractors + d.buses + d.vans;
        if (units === 0 && !d.carrierRoles.includes("broker") && !d.carrierRoles.includes("freight-forwarder")) e.fleet = "Enter at least one power unit";
        if (d.ownedUnits === null && units > 0) e.ownedUnits = "Please answer";
        if (d.gvwrOver26k === null && units > 0) e.gvwrOver26k = "Please answer";
        if (units > 0 && d.driversTotal < 1) e.driversTotal = "Enter number of drivers";
        if (d.driversCdl > d.driversTotal) e.driversCdl = "Cannot exceed total drivers";
        if (!d.officerName.trim()) e.officerName = "Company official name required";
        if (!d.officerTitle.trim()) e.officerTitle = "Title required (e.g. Owner)";
      }
      return e;
    },
    buildSummary: (d) => ({
      "Legal name": d.legalName,
      "DBA": d.dba,
      "Entity": entityLabel(d.entityType),
      "Tax ID": `${d.taxIdType.toUpperCase()} ••••${d.taxId.replace(/\D/g, "").slice(-4)}`,
      "Existing USDOT": d.hasExistingDot ? d.existingDot : "No",
      "Address": `${d.address}, ${d.city}, ${d.state} ${d.zip}`,
      "Operation": d.operationTypes.join(", "),
      "Roles": d.carrierRoles.join(", "),
      "Hazmat / Passengers": `${d.hazmat ? "Yes" : "No"} / ${d.passengers ? `Yes (${d.passengerCapacity})` : "No"}`,
      "Cargo": d.cargo.join(", "),
      "Power units": String(d.straightTrucks + d.tractors + d.buses + d.vans),
      "Trailers": String(d.trailers),
      "Drivers (CDL)": `${d.driversTotal} (${d.driversCdl})`,
      "Company official": `${d.officerName}, ${d.officerTitle}`,
      "Notes": d.notes,
    }),
  });

  if (w.result) {
    return (
      <SuccessScreen
        result={w.result}
        serviceLabel="USDOT Number Registration"
        email={w.contact.email}
        nextSteps={[
          "A specialist verifies your business details against IRS/USPS records.",
          "You receive a secure payment link; once paid we file your USDOT application with FMCSA.",
          "Your USDOT number is typically issued the same day and emailed to you with your MCS-150 confirmation.",
          w.data.needsAuthority ? "We then start your MC operating authority, BOC-3 and UCR filings." : "We remind you before your biennial MCS-150 update is due.",
        ]}
      />
    );
  }

  const d = w.data;
  const toggle = (key: "operationTypes" | "carrierRoles" | "cargo", v: string) =>
    w.update(key, d[key].includes(v) ? d[key].filter((x) => x !== v) : [...d[key], v]);

  const units = d.straightTrucks + d.tractors + d.buses + d.vans;
  const fee = pricing.usdotFee;

  return (
    <FormPage title="USDOT Number Registration" subtitle="Everything FMCSA needs to issue your USDOT number. Takes about 10 minutes." steps={STEPS} step={w.step} onExit={onExit} badge="New registration">
      {w.step === 1 && (
        <div className="space-y-8">
          <section>
            <SectionTitle step={1} title="Business structure" subtitle="How is your business legally organized?" />
            <OptionCards
              value={d.entityType}
              onChange={(v) => w.update("entityType", v)}
              options={[
                { id: "sole", title: "Sole Proprietor", description: "Individual / owner-operator", icon: <User className="w-5 h-5" /> },
                { id: "llc", title: "LLC", description: "Limited Liability Company", icon: <Shield className="w-5 h-5" /> },
                { id: "corp", title: "Corporation", description: "Inc., S-Corp or C-Corp", icon: <Building2 className="w-5 h-5" /> },
                { id: "partnership", title: "Partnership", description: "Two or more owners", icon: <Briefcase className="w-5 h-5" /> },
              ]}
            />
            <FieldError error={w.errors.entityType} />
          </section>

          <section className="space-y-4">
            <SectionTitle title="Business identification" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextInput label="Legal business name" required hint="Exactly as registered with the IRS / Secretary of State" value={d.legalName} onChange={(e) => w.update("legalName", e.target.value)} error={w.errors.legalName} placeholder="e.g. Smith Freight LLC" wrapperClassName="sm:col-span-2" />
              <TextInput label="DBA (Doing Business As)" hint="Optional trade name" value={d.dba} onChange={(e) => w.update("dba", e.target.value)} placeholder="Optional" />
              <div>
                <FieldLabel required>Tax ID type</FieldLabel>
                <div className="flex p-1 bg-gray-100 rounded-xl">
                  {(["ein", "ssn"] as const).map((t) => (
                    <button key={t} type="button" onClick={() => w.patch({ taxIdType: t, taxId: "" } as Partial<Data>)} className={`flex-1 py-2 rounded-lg font-bold text-sm ${d.taxIdType === t ? "bg-white text-navy shadow-sm" : "text-gray-500"}`}>
                      {t === "ein" ? "EIN" : "SSN"}
                    </button>
                  ))}
                </div>
              </div>
              <TextInput
                label={d.taxIdType === "ein" ? "Employer Identification Number (EIN)" : "Social Security Number"}
                required
                inputMode="numeric"
                value={d.taxId}
                onChange={(e) => w.update("taxId", maskTaxId(e.target.value, d.taxIdType))}
                error={w.errors.taxId}
                placeholder={d.taxIdType === "ein" ? "XX-XXXXXXX" : "XXX-XX-XXXX"}
                hint={d.taxIdType === "ssn" ? "FMCSA strongly encourages sole proprietors to obtain a free EIN from the IRS instead." : undefined}
                wrapperClassName="sm:col-span-2"
              />
            </div>
            <YesNo label="Does this business already have a USDOT number?" hint="Only one USDOT number is allowed per legal entity." value={d.hasExistingDot} onChange={(v) => w.update("hasExistingDot", v)} />
            <FieldError error={w.errors.hasExistingDot} />
            {d.hasExistingDot && (
              <InfoNote tone="blue">
                <TextInput label="Existing USDOT number" required inputMode="numeric" value={d.existingDot} onChange={(e) => w.update("existingDot", e.target.value.replace(/\D/g, "").slice(0, 8))} error={w.errors.existingDot} />
                <p className="mt-2 text-xs">If you already have a USDOT number you probably need an <a href="#/mcs-150" className="underline font-bold">MCS-150 update</a> or <a href="#/operating-authority" className="underline font-bold">operating authority</a> instead. We'll confirm with you.</p>
              </InfoNote>
            )}
          </section>

          <section className="space-y-4">
            <SectionTitle title="Principal place of business" subtitle="Physical street address where safety records are kept. PO Boxes are not accepted by FMCSA." />
            <AddressFields prefix="" d={d} w={w} />
            <Checkbox id="mailSame" checked={d.mailingSame} onChange={(v) => w.update("mailingSame", v)}>Mailing address is the same as the physical address</Checkbox>
            {!d.mailingSame && <AddressFields prefix="mail" d={d} w={w} />}
            <TextInput label="Business phone" type="tel" value={d.businessPhone} onChange={(e) => w.update("businessPhone", e.target.value)} placeholder="If different from your mobile" wrapperClassName="sm:w-1/2" />
          </section>
        </div>
      )}

      {w.step === 2 && (
        <div className="space-y-8">
          <section>
            <SectionTitle step={2} title="Where will you operate?" />
            <OptionCards
              multiple
              values={d.operationTypes}
              onChange={(v) => toggle("operationTypes", v)}
              columns={1}
              options={[
                { id: "interstate", title: "Interstate", description: "Across state lines, or cargo/passengers that originate or end in another state or country" },
                { id: "intrastate-hazmat", title: "Intrastate – Hazmat", description: "Within one state only, hauling placardable hazardous materials" },
                { id: "intrastate-nonhazmat", title: "Intrastate – Non-Hazmat", description: "Within one state only, no hazardous materials" },
              ]}
            />
            <FieldError error={w.errors.operationTypes} />
          </section>

          <section>
            <SectionTitle title="Type of operation" subtitle="Select all that apply." />
            <OptionCards
              multiple
              values={d.carrierRoles}
              onChange={(v) => toggle("carrierRoles", v)}
              options={[
                { id: "for-hire-property", title: "For-hire carrier (property)", description: "Paid to haul other people's freight", icon: <Truck className="w-5 h-5" /> },
                { id: "private-property", title: "Private carrier (property)", description: "Hauling your own goods", icon: <Package className="w-5 h-5" /> },
                { id: "passengers", title: "Passenger carrier", description: "For-hire or private passengers", icon: <Bus className="w-5 h-5" /> },
                { id: "broker", title: "Broker", description: "Arranging freight, no trucks", icon: <Handshake className="w-5 h-5" /> },
                { id: "freight-forwarder", title: "Freight forwarder", description: "Consolidating & shipping freight", icon: <Package className="w-5 h-5" /> },
                { id: "hazmat-shipper", title: "Hazmat shipper", description: "Offering hazmat for transport", icon: <Shield className="w-5 h-5" /> },
              ]}
            />
            <FieldError error={w.errors.carrierRoles} />
          </section>

          <section className="space-y-3">
            <YesNo label="Will you transport placardable hazardous materials?" hint="Requires a hazmat safety permit in some cases." value={d.hazmat} onChange={(v) => w.update("hazmat", v)} />
            <FieldError error={w.errors.hazmat} />
            <YesNo label="Will you transport passengers?" value={d.passengers} onChange={(v) => w.update("passengers", v)} />
            <FieldError error={w.errors.passengers} />
            {d.passengers && (
              <Select label="Vehicle seating capacity" required value={d.passengerCapacity} onChange={(e) => w.update("passengerCapacity", e.target.value)} error={w.errors.passengerCapacity} options={[
                { value: "1-8", label: "1–8 passengers (incl. driver)" },
                { value: "9-15", label: "9–15 passengers" },
                { value: "16+", label: "16 or more passengers" },
              ]} />
            )}
            <YesNo label="Do you need interstate operating authority (MC number)?" hint="Required for for-hire carriers crossing state lines, brokers and freight forwarders. $300 FMCSA fee per authority." value={d.needsAuthority} onChange={(v) => w.update("needsAuthority", v)} />
          </section>

          {!d.carrierRoles.includes("broker") && (
            <section>
              <SectionTitle title="Cargo classifications" subtitle="Select everything you expect to haul." />
              <div className="flex flex-wrap gap-2">
                {CARGO_CLASSIFICATIONS.map((c) => {
                  const on = d.cargo.includes(c);
                  return (
                    <button key={c} type="button" onClick={() => toggle("cargo", c)} className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold border transition-all ${on ? "bg-navy text-white border-navy" : "bg-white text-gray-600 border-gray-200 hover:border-navy"}`}>
                      {c}
                    </button>
                  );
                })}
              </div>
              <FieldError error={w.errors.cargo} />
            </section>
          )}
        </div>
      )}

      {w.step === 3 && (
        <div className="space-y-8">
          <section className="space-y-3">
            <SectionTitle step={3} title="Vehicles" subtitle="Count every vehicle you will operate in the first year, whether owned, term-leased or trip-leased." />
            <NumberStepper label="Straight trucks" hint="Box trucks, dump trucks, etc." value={d.straightTrucks} onChange={(v) => w.update("straightTrucks", v)} />
            <NumberStepper label="Truck tractors" hint="Semi tractors" value={d.tractors} onChange={(v) => w.update("tractors", v)} />
            <NumberStepper label="Trailers" value={d.trailers} onChange={(v) => w.update("trailers", v)} />
            <NumberStepper label="Buses / motorcoaches" value={d.buses} onChange={(v) => w.update("buses", v)} />
            <NumberStepper label="Vans / mini-buses / limousines" value={d.vans} onChange={(v) => w.update("vans", v)} />
            <FieldError error={w.errors.fleet} />
            {units > 0 && (
              <>
                <YesNo label="Do you own the power units?" hint="Select No if all units are leased." value={d.ownedUnits} onChange={(v) => w.update("ownedUnits", v)} />
                <FieldError error={w.errors.ownedUnits} />
                <YesNo label="Is any vehicle over 26,001 lbs GVWR?" hint="Determines CDL and IRP/IFTA requirements." value={d.gvwrOver26k} onChange={(v) => w.update("gvwrOver26k", v)} />
                <FieldError error={w.errors.gvwrOver26k} />
              </>
            )}
          </section>

          <section className="space-y-3">
            <SectionTitle title="Drivers" subtitle="Include yourself if you drive. Part-time and leased drivers count." />
            <NumberStepper label="Total drivers" value={d.driversTotal} onChange={(v) => w.update("driversTotal", v)} />
            <FieldError error={w.errors.driversTotal} />
            <NumberStepper label="Drivers with a CDL" value={d.driversCdl} onChange={(v) => w.update("driversCdl", v)} />
            <FieldError error={w.errors.driversCdl} />
            <NumberStepper label="Drivers operating beyond 100 air-miles" hint="Interstate drivers who need full HOS logs" value={d.driversInterstate} onChange={(v) => w.update("driversInterstate", v)} />
            <Select label="Estimated annual mileage" value={d.estMileage} onChange={(e) => w.update("estMileage", e.target.value)} options={[
              { value: "<25000", label: "Under 25,000 miles" }, { value: "25000-50000", label: "25,000 – 50,000" }, { value: "50000-100000", label: "50,000 – 100,000" },
              { value: "100000-250000", label: "100,000 – 250,000" }, { value: "250000+", label: "Over 250,000" },
            ]} wrapperClassName="sm:w-1/2" />
          </section>

          <section className="space-y-4">
            <SectionTitle title="Certifying company official" subtitle="The owner/officer who certifies the application. FMCSA requires name and title." />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextInput label="Full name" required value={d.officerName} onChange={(e) => w.update("officerName", e.target.value)} error={w.errors.officerName} />
              <TextInput label="Title" required value={d.officerTitle} onChange={(e) => w.update("officerTitle", e.target.value)} error={w.errors.officerTitle} placeholder="Owner, President, Member…" />
            </div>
          </section>
        </div>
      )}

      {w.step === 4 && (
        <ContactFields
          value={w.contact}
          onChange={w.setContact}
          errors={w.errors}
          extra={
            <TextInput label="Anything else we should know?" value={d.notes} onChange={(e) => w.update("notes", e.target.value)} placeholder="Optional – e.g. when you plan to start operating" />
          }
        />
      )}

      {w.step === 5 && (
        <>
          <ReviewStep
            contact={w.contact}
            consent={w.consent}
            onConsent={w.setConsent}
            consentError={w.errors.consent}
            fee={formatUSD(fee)}
            feeNote="Service fee (USDOT number itself is free from FMCSA)"
            groups={[
              { title: "Business", rows: [["Legal name", d.legalName], ["DBA", d.dba], ["Entity", entityLabel(d.entityType)], ["Tax ID", `${d.taxIdType.toUpperCase()} ••••${d.taxId.replace(/\D/g, "").slice(-4)}`], ["Address", `${d.address}, ${d.city}, ${d.state} ${d.zip}`]] },
              { title: "Operation", rows: [["Area", d.operationTypes.join(", ")], ["Roles", d.carrierRoles.join(", ")], ["Hazmat", d.hazmat ? "Yes" : "No"], ["Passengers", d.passengers ? `Yes (${d.passengerCapacity})` : "No"], ["MC authority", d.needsAuthority ? "Yes" : d.needsAuthority === false ? "No" : "Undecided"]] },
              { title: "Fleet & drivers", rows: [["Power units", String(units)], ["Trailers", String(d.trailers)], ["Drivers", `${d.driversTotal} (${d.driversCdl} CDL)`], ["Official", `${d.officerName}, ${d.officerTitle}`]] },
            ]}
          />
          {w.submitError && <InfoNote tone="red">{w.submitError}</InfoNote>}
        </>
      )}

      <FormNav onBack={() => w.back(onExit)} onNext={w.next} isFirst={w.step === 1} isLast={w.step === STEPS.length} nextLabel={w.step === STEPS.length ? "Submit application" : "Continue"} loading={w.submitting} />
    </FormPage>
  );
}

function AddressFields({ prefix, d, w }: { prefix: "" | "mail"; d: Data; w: ReturnType<typeof useWizard<Data>> }) {
  const k = (f: string) => (prefix ? `${prefix}${f[0].toUpperCase()}${f.slice(1)}` : f) as keyof Data;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
      <TextInput label={prefix ? "Mailing street address" : "Street address"} required value={d[k("address")] as string} onChange={(e) => w.update(k("address"), e.target.value as never)} error={w.errors[k("address")]} wrapperClassName="sm:col-span-6" autoComplete="street-address" />
      <TextInput label="City" required value={d[k("city")] as string} onChange={(e) => w.update(k("city"), e.target.value as never)} error={w.errors[k("city")]} wrapperClassName="sm:col-span-3" />
      <Select label="State" required value={d[k("state")] as string} onChange={(e) => w.update(k("state"), e.target.value as never)} error={w.errors[k("state")]} options={US_STATES} wrapperClassName="sm:col-span-2" />
      <TextInput label="ZIP" required inputMode="numeric" value={d[k("zip")] as string} onChange={(e) => w.update(k("zip"), e.target.value.replace(/[^\d-]/g, "").slice(0, 10) as never)} error={w.errors[k("zip")]} wrapperClassName="sm:col-span-1" />
    </div>
  );
}

function entityLabel(t: string) {
  return ({ sole: "Sole Proprietor", llc: "LLC", corp: "Corporation", partnership: "Partnership", other: "Other" } as Record<string, string>)[t] || "";
}

function maskTaxId(v: string, type: "ein" | "ssn") {
  const dgt = v.replace(/\D/g, "").slice(0, 9);
  if (type === "ein") return dgt.length > 2 ? `${dgt.slice(0, 2)}-${dgt.slice(2)}` : dgt;
  if (dgt.length > 5) return `${dgt.slice(0, 3)}-${dgt.slice(3, 5)}-${dgt.slice(5)}`;
  if (dgt.length > 3) return `${dgt.slice(0, 3)}-${dgt.slice(3)}`;
  return dgt;
}
