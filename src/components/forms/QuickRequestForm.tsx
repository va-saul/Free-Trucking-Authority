import { useState } from "react";
import { KeyRound, FileBadge, FileCheck, ClipboardCheck, MessageSquare, HelpCircle } from "lucide-react";
import { useWizard } from "../../lib/useWizard";
import { FormPage, ContactFields, ReviewStep, SuccessScreen } from "../ui/FormShell";
import { FormNav, OptionCards, TextInput, TextArea, Select, SectionTitle, InfoNote, FieldError } from "../ui/Form";

const STEPS = ["Request", "Contact", "Review"];

export const QUICK_REQUESTS = [
  { id: "compliance-check", title: "Free compliance check", description: "We review your USDOT/MC status, UCR, MCS-150 date & insurance", icon: <ClipboardCheck className="w-5 h-5" /> },
  { id: "usdot-pin", title: "USDOT PIN request", description: "Recover or request your FMCSA PIN", icon: <KeyRound className="w-5 h-5" /> },
  { id: "authority-letter", title: "Authority letter / MC certificate copy", description: "Official proof of operating authority", icon: <FileBadge className="w-5 h-5" /> },
  { id: "ucr-copy", title: "UCR receipt copy", description: "Duplicate proof of registration", icon: <FileCheck className="w-5 h-5" /> },
  { id: "question", title: "General question", description: "Talk to a compliance specialist", icon: <HelpCircle className="w-5 h-5" /> },
  { id: "other", title: "Something else", icon: <MessageSquare className="w-5 h-5" /> },
] as const;

type RequestId = (typeof QUICK_REQUESTS)[number]["id"];

const initial = {
  type: "" as "" | RequestId,
  dot: "",
  mc: "",
  legalName: "",
  message: "",
  preferredContact: "" as "" | "phone" | "email" | "text",
  bestTime: "",
};
type Data = typeof initial;

export default function QuickRequestForm({ onExit, initialType = "" }: { onExit: () => void; initialType?: string }) {
  const [_, setRerender] = useState(0);
  const w = useWizard<Data>({
    service: initialType === "question" || initialType === "other" ? "contact" : "quick-request",
    serviceLabel: "Quick Request",
    totalSteps: STEPS.length,
    initialData: { ...initial, type: (QUICK_REQUESTS.some((q) => q.id === initialType) ? initialType : "") as Data["type"] },
    contactStep: 2,
    validateStep: (s, d) => {
      const e: Record<string, string> = {};
      if (s === 1) {
        if (!d.type) e.type = "Select a request type";
        const needsDot = ["usdot-pin", "authority-letter", "ucr-copy", "compliance-check"].includes(d.type);
        if (needsDot && !/^\d{5,8}$/.test(d.dot)) e.dot = "USDOT number is required for this request";
        if ((d.type === "question" || d.type === "other") && d.message.trim().length < 10) e.message = "Tell us a little more (at least 10 characters)";
      }
      if (s === 2 && !d.preferredContact) e.preferredContact = "How should we reach you?";
      return e;
    },
    buildSummary: (d) => ({
      "Request": QUICK_REQUESTS.find((q) => q.id === d.type)?.title || d.type,
      "USDOT": d.dot,
      "MC": d.mc,
      "Legal name": d.legalName,
      "Message": d.message,
      "Preferred contact": d.preferredContact,
      "Best time": d.bestTime,
    }),
  });

  const d = w.data;
  const label = QUICK_REQUESTS.find((q) => q.id === d.type)?.title || "Request";

  if (w.result) {
    return <SuccessScreen result={w.result} serviceLabel={label} email={w.contact.email} nextSteps={["A specialist picks up your request within 1 business day.", "We contact you the way you asked (phone, text or email).", "Documents you requested are emailed as PDFs once verified."]} />;
  }

  const needsDot = ["usdot-pin", "authority-letter", "ucr-copy", "compliance-check"].includes(d.type);

  return (
    <FormPage title="Quick Request" subtitle="Need a document, a PIN or just an answer? Two minutes and we'll take it from there." steps={STEPS} step={w.step} onExit={onExit}>
      {w.step === 1 && (
        <div className="space-y-6">
          <SectionTitle step={1} title="What do you need?" />
          <OptionCards value={d.type} onChange={(v) => { w.update("type", v); setRerender((n) => n + 1); }} options={QUICK_REQUESTS as unknown as { id: Data["type"]; title: string; description?: string; icon?: React.ReactNode }[]} />
          <FieldError error={w.errors.type} />
          {d.type && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextInput label="USDOT number" required={needsDot} inputMode="numeric" value={d.dot} onChange={(e) => w.update("dot", e.target.value.replace(/\D/g, "").slice(0, 8))} error={w.errors.dot} />
              <TextInput label="MC number" value={d.mc} onChange={(e) => w.update("mc", e.target.value)} placeholder="Optional" />
              <TextInput label="Legal business name" value={d.legalName} onChange={(e) => w.update("legalName", e.target.value)} wrapperClassName="sm:col-span-2" />
              <TextArea label={d.type === "question" || d.type === "other" ? "Your message" : "Anything we should know?"} required={d.type === "question" || d.type === "other"} value={d.message} onChange={(e) => w.update("message", e.target.value)} error={w.errors.message} wrapperClassName="sm:col-span-2" />
            </div>
          )}
          {d.type === "usdot-pin" && <InfoNote tone="blue">FMCSA mails PINs to the address on file or emails them to the registered email. We'll walk you through the fastest option for your record.</InfoNote>}
        </div>
      )}

      {w.step === 2 && (
        <ContactFields
          value={w.contact}
          onChange={w.setContact}
          errors={w.errors}
          extra={
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select label="Preferred contact method" required value={d.preferredContact} onChange={(e) => w.update("preferredContact", e.target.value as Data["preferredContact"])} error={w.errors.preferredContact} options={[
                { value: "phone", label: "Phone call" }, { value: "text", label: "Text message" }, { value: "email", label: "Email" },
              ]} />
              <TextInput label="Best time to reach you" value={d.bestTime} onChange={(e) => w.update("bestTime", e.target.value)} placeholder="e.g. weekdays after 2pm ET" />
            </div>
          }
        />
      )}

      {w.step === 3 && (
        <>
          <ReviewStep
            contact={w.contact}
            consent={w.consent}
            onConsent={w.setConsent}
            consentError={w.errors.consent}
            groups={[{ title: "Request", rows: [["Type", label], ["USDOT", d.dot], ["MC", d.mc], ["Business", d.legalName], ["Message", d.message], ["Contact via", d.preferredContact], ["Best time", d.bestTime]] }]}
          />
          {w.submitError && <InfoNote tone="red">{w.submitError}</InfoNote>}
        </>
      )}

      <FormNav onBack={() => w.back(onExit)} onNext={w.next} isFirst={w.step === 1} isLast={w.step === STEPS.length} nextLabel={w.step === STEPS.length ? "Send request" : "Continue"} loading={w.submitting} />
    </FormPage>
  );
}
