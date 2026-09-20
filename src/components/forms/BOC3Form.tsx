import { useState } from "react";
import { Truck, Handshake, Package } from "lucide-react";
import { useWizard } from "../../lib/useWizard";
import { FormPage, ContactFields, ReviewStep, SuccessScreen, CarrierLookup, CarrierCard } from "../ui/FormShell";
import { FormNav, OptionCards, TextInput, Select, YesNo, SectionTitle, InfoNote, FieldError } from "../ui/Form";
import { US_STATES } from "../../data/usStates";
import { CarrierData, parseAddress } from "../../services/dotService";
import { isZip } from "../../services/submissionService";
import { pricing, formatUSD } from "../../config/site";

const STEPS = ["Carrier", "Designation", "Contact", "Review"];

const initial = {
  dot: "",
  mc: "",
  carrier: null as CarrierData | null,
  manual: false,
  legalName: "",
  address: "", city: "", state: "", zip: "",
  entityRole: "" as "" | "carrier" | "broker" | "freight-forwarder",
  reason: "" as "" | "new-authority" | "reinstatement" | "change-agent" | "address-update",
  authorityPending: null as boolean | null,
  applicationDate: "",
  signerName: "",
  signerTitle: "",
  notes: "",
};
type Data = typeof initial;

export default function BOC3Form({ onExit, prefilledDot = "" }: { onExit: () => void; prefilledDot?: string }) {
  const [dotInput, setDotInput] = useState(prefilledDot);
  const w = useWizard<Data>({
    service: "boc-3",
    serviceLabel: "BOC-3 Process Agent Filing",
    totalSteps: STEPS.length,
    initialData: { ...initial, dot: prefilledDot },
    contactStep: 3,
    validateStep: (s, d) => {
      const e: Record<string, string> = {};
      if (s === 1) {
        if (!d.carrier && !d.manual) e.lookup = "Look up your USDOT number or enter details manually";
        if (!/^\d{5,8}$/.test(d.dot)) e.dot = "Enter a valid USDOT number";
        if (!d.legalName.trim()) e.legalName = "Legal name is required";
        if (!d.address.trim()) e.address = "Required";
        if (!d.city.trim()) e.city = "Required";
        if (!d.state) e.state = "Required";
        if (!isZip(d.zip)) e.zip = "Valid ZIP required";
      }
      if (s === 2) {
        if (!d.entityRole) e.entityRole = "Select your entity type";
        if (!d.reason) e.reason = "Select the reason for filing";
        if (d.authorityPending === null) e.authorityPending = "Please answer";
        if (!d.signerName.trim()) e.signerName = "Required";
        if (!d.signerTitle.trim()) e.signerTitle = "Required";
      }
      return e;
    },
    buildSummary: (d) => ({
      "USDOT": d.dot,
      "MC / FF": d.mc,
      "Legal name": d.legalName,
      "Address": `${d.address}, ${d.city}, ${d.state} ${d.zip}`,
      "Entity": d.entityRole,
      "Reason": d.reason,
      "Authority pending": d.authorityPending ? "Yes" : "No",
      "Authorized signer": `${d.signerName}, ${d.signerTitle}`,
      "Fee": formatUSD(pricing.boc3Fee),
      "Notes": d.notes,
    }),
  });

  const d = w.data;
  if (w.result) {
    return (
      <SuccessScreen
        result={w.result}
        serviceLabel="BOC-3 Filing"
        email={w.contact.email}
        nextSteps={[
          "We confirm your MC/FF docket number (or wait for FMCSA to issue it if your authority is pending).",
          "You receive a secure payment link for the blanket designation fee.",
          "Your BOC-3 is filed electronically with FMCSA and a stamped copy is emailed to you – keep it with your authority documents.",
        ]}
      />
    );
  }

  return (
    <FormPage
      title="BOC-3 Process Agent Designation"
      subtitle="Blanket designation of process agents in all 50 states + DC. Required before FMCSA activates operating authority."
      steps={STEPS}
      step={w.step}
      onExit={onExit}
      badge="Blanket agent"
      aside={
        <>
          <CarrierCard data={d.carrier} dot={d.dot} />
          <InfoNote tone="blue">
            <strong>Why a blanket agent?</strong> Motor carriers cannot file their own BOC-3 – only a registered process agent can. One blanket filing covers every state, so you never miss court papers.
          </InfoNote>
        </>
      }
    >
      {w.step === 1 && (
        <div className="space-y-8">
          <section className="space-y-4">
            <SectionTitle step={1} title="Carrier information" subtitle="The BOC-3 must match the legal name and address on your USDOT / MC record exactly." />
            <CarrierLookup
              value={dotInput}
              onChange={setDotInput}
              autoRun={Boolean(prefilledDot)}
              onFound={(c, manual) => {
                if (c) {
                  const a = parseAddress(c.physicalAddress);
                  w.patch({ carrier: c, manual: false, dot: c.usdotNumber, mc: c.mcNumber, legalName: c.legalName, address: a.street, city: a.city, state: a.state, zip: a.zip });
                } else w.patch({ carrier: null, manual, dot: dotInput });
              }}
            />
            <FieldError error={w.errors.lookup} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextInput label="USDOT number" required inputMode="numeric" value={d.dot} onChange={(e) => w.update("dot", e.target.value.replace(/\D/g, "").slice(0, 8))} error={w.errors.dot} />
              <TextInput label="MC / FF docket number" hint="Leave blank if not yet issued" value={d.mc} onChange={(e) => w.update("mc", e.target.value)} placeholder="MC-123456" />
              <TextInput label="Legal business name" required value={d.legalName} onChange={(e) => w.update("legalName", e.target.value)} error={w.errors.legalName} wrapperClassName="sm:col-span-2" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
              <TextInput label="Principal address" required value={d.address} onChange={(e) => w.update("address", e.target.value)} error={w.errors.address} wrapperClassName="sm:col-span-6" />
              <TextInput label="City" required value={d.city} onChange={(e) => w.update("city", e.target.value)} error={w.errors.city} wrapperClassName="sm:col-span-3" />
              <Select label="State" required value={d.state} onChange={(e) => w.update("state", e.target.value)} error={w.errors.state} options={US_STATES} wrapperClassName="sm:col-span-2" />
              <TextInput label="ZIP" required inputMode="numeric" value={d.zip} onChange={(e) => w.update("zip", e.target.value.replace(/[^\d-]/g, "").slice(0, 10))} error={w.errors.zip} wrapperClassName="sm:col-span-1" />
            </div>
          </section>
        </div>
      )}

      {w.step === 2 && (
        <div className="space-y-8">
          <section>
            <SectionTitle step={2} title="Entity type" />
            <OptionCards
              columns={3}
              value={d.entityRole}
              onChange={(v) => w.update("entityRole", v)}
              options={[
                { id: "carrier", title: "Motor carrier", icon: <Truck className="w-5 h-5" /> },
                { id: "broker", title: "Broker", icon: <Handshake className="w-5 h-5" /> },
                { id: "freight-forwarder", title: "Freight forwarder", icon: <Package className="w-5 h-5" /> },
              ]}
            />
            <FieldError error={w.errors.entityRole} />
          </section>
          <section>
            <SectionTitle title="Reason for filing" />
            <OptionCards
              value={d.reason}
              onChange={(v) => w.update("reason", v)}
              options={[
                { id: "new-authority", title: "New operating authority", description: "Must be on file within 90 days of MC issuance" },
                { id: "reinstatement", title: "Reinstating authority", description: "Revoked / inactive authority" },
                { id: "change-agent", title: "Changing process agent", description: "Replace a previous blanket company" },
                { id: "address-update", title: "Update after address/name change", description: "Record no longer matches" },
              ]}
            />
            <FieldError error={w.errors.reason} />
          </section>
          <section className="space-y-3">
            <YesNo label="Is your operating authority application currently pending with FMCSA?" hint="If yes, we file as soon as your docket number is assigned." value={d.authorityPending} onChange={(v) => w.update("authorityPending", v)} />
            <FieldError error={w.errors.authorityPending} />
            {d.authorityPending && <TextInput label="Date you applied (approx.)" type="date" value={d.applicationDate} onChange={(e) => w.update("applicationDate", e.target.value)} wrapperClassName="sm:w-1/2" />}
          </section>
          <section className="space-y-4">
            <SectionTitle title="Authorized signer" subtitle="Owner or officer authorized to designate process agents for the company." />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextInput label="Full name" required value={d.signerName} onChange={(e) => w.update("signerName", e.target.value)} error={w.errors.signerName} />
              <TextInput label="Title" required value={d.signerTitle} onChange={(e) => w.update("signerTitle", e.target.value)} error={w.errors.signerTitle} placeholder="Owner, Member, President…" />
            </div>
          </section>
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
            fee={formatUSD(pricing.boc3Fee)}
            feeNote="One-time blanket designation (no FMCSA fee)"
            groups={[
              { title: "Carrier", rows: [["USDOT", d.dot], ["MC / FF", d.mc], ["Legal name", d.legalName], ["Address", `${d.address}, ${d.city}, ${d.state} ${d.zip}`]] },
              { title: "Designation", rows: [["Entity", d.entityRole], ["Reason", d.reason], ["Authority pending", d.authorityPending ? "Yes" : "No"], ["Signer", `${d.signerName}, ${d.signerTitle}`]] },
            ]}
          />
          {w.submitError && <InfoNote tone="red">{w.submitError}</InfoNote>}
        </>
      )}

      <FormNav onBack={() => w.back(onExit)} onNext={w.next} isFirst={w.step === 1} isLast={w.step === STEPS.length} nextLabel={w.step === STEPS.length ? "Submit filing" : "Continue"} loading={w.submitting} />
    </FormPage>
  );
}
