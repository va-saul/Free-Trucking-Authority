import { useState, useCallback } from "react";
import { ContactInfo, SubmissionPayload, SubmissionResult, ServiceKey, submitApplication, validateContact } from "../services/submissionService";

const emptyContact: ContactInfo = { firstName: "", lastName: "", email: "", phone: "" };

/**
 * Shared state machine for every multi-step service form:
 * step navigation, per-step validation, contact info, consent and submit.
 */
export function useWizard<TData extends Record<string, unknown>>(opts: {
  service: ServiceKey;
  serviceLabel: string;
  totalSteps: number;
  initialData: TData;
  /** Return a map of field -> error for the given step. Empty object = valid. */
  validateStep: (step: number, data: TData, contact: ContactInfo) => Record<string, string>;
  /** Build the human-readable summary used in emails & status page. */
  buildSummary: (data: TData, contact: ContactInfo) => Record<string, string>;
  /** Which step holds the contact fields (validated with validateContact). */
  contactStep?: number;
}) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<TData>(opts.initialData);
  const [contact, setContact] = useState<ContactInfo>(emptyContact);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [result, setResult] = useState<SubmissionResult | null>(null);

  const update = useCallback(<K extends keyof TData>(key: K, value: TData[K]) => {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => {
      if (!e[key as string]) return e;
      const { [key as string]: _omit, ...rest } = e;
      return rest;
    });
  }, []);

  const patch = useCallback((values: Partial<TData>) => setData((d) => ({ ...d, ...values })), []);

  const validate = (s: number) => {
    let e = opts.validateStep(s, data, contact);
    if (s === opts.contactStep) e = { ...e, ...validateContact(contact) };
    if (s === opts.totalSteps && !consent) e = { ...e, consent: "Please accept the certification to continue" };
    setErrors(e);
    if (Object.keys(e).length) {
      // Scroll the first error into view on mobile.
      requestAnimationFrame(() => document.querySelector(".text-red-500")?.scrollIntoView({ behavior: "smooth", block: "center" }));
    }
    return Object.keys(e).length === 0;
  };

  const next = async () => {
    if (!validate(step)) return;
    if (step < opts.totalSteps) {
      setStep(step + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    // Submit
    setSubmitting(true);
    setSubmitError("");
    const payload: SubmissionPayload = {
      service: opts.service,
      serviceLabel: opts.serviceLabel,
      contact,
      data,
      summary: opts.buildSummary(data, contact),
      consent,
    };
    try {
      const r = await submitApplication(payload);
      setResult(r);
      window.scrollTo({ top: 0 });
    } catch (e: any) {
      setSubmitError(e.message || "Something went wrong. Please try again or call us.");
    } finally {
      setSubmitting(false);
    }
  };

  const back = (onExit: () => void) => {
    if (step === 1) return onExit();
    setErrors({});
    setStep(step - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goTo = (s: number) => {
    setErrors({});
    setStep(Math.max(1, Math.min(opts.totalSteps, s)));
  };

  return { step, data, update, patch, contact, setContact, consent, setConsent, errors, next, back, goTo, submitting, submitError, result };
}
