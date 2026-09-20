import { useState, FormEvent } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Search, Loader2, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import { TextInput, InfoNote, ReviewGroup, ReviewRow } from "./ui/Form";
import { checkStatus, STATUS_LABELS, isEmail } from "../services/submissionService";
import { site } from "../config/site";

export default function StatusCheck({ onBack }: { onBack: () => void }) {
  const [reference, setReference] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Awaited<ReturnType<typeof checkStatus>> | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!reference.trim() || !isEmail(email)) {
      setError("Enter your reference number and the email you used.");
      return;
    }
    setLoading(true);
    setError("");
    setResult(null);
    try {
      setResult(await checkStatus(reference, email));
    } catch (err: any) {
      setError(err.message || "Unable to find that application.");
    } finally {
      setLoading(false);
    }
  };

  const steps = ["received", "in_review", "filed", "completed"];
  const idx = result ? Math.max(0, steps.indexOf(result.status === "awaiting_customer" ? "in_review" : result.status)) : 0;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 sm:py-12">
      <button onClick={onBack} className="flex items-center text-navy/60 hover:text-navy mb-6 font-bold text-sm">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back
      </button>
      <h1 className="text-2xl sm:text-4xl font-black text-navy mb-2">Check application status</h1>
      <p className="text-gray-500 mb-8">Enter the reference number from your confirmation email.</p>

      <form onSubmit={submit} className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-navy/5 p-5 sm:p-8 space-y-4">
        <TextInput label="Reference number" required value={reference} onChange={(e) => setReference(e.target.value.toUpperCase())} placeholder="e.g. UCR-260921-A1B2C3" className="font-mono" />
        <TextInput label="Email address" required type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        {error && <InfoNote tone="red"><span className="flex items-center gap-2"><AlertCircle className="w-4 h-4" />{error}</span></InfoNote>}
        <button type="submit" disabled={loading} className="w-full bg-navy text-white font-bold py-3.5 rounded-xl hover:bg-navy/90 disabled:opacity-50 flex items-center justify-center gap-2">
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />} Check status
        </button>
      </form>

      {result && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-6 space-y-4">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 sm:p-8">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-400 font-bold">{result.serviceLabel}</p>
                <p className="text-xl font-black text-navy font-mono">{result.reference}</p>
              </div>
              <span className={`text-xs font-black px-3 py-1.5 rounded-full ${result.status === "completed" ? "bg-green-100 text-green-700" : result.status === "cancelled" ? "bg-red-100 text-red-700" : "bg-amber/15 text-amber"}`}>
                {STATUS_LABELS[result.status] || result.status}
              </span>
            </div>
            {result.status !== "cancelled" && (
              <div className="flex items-center justify-between relative mb-6">
                <div className="absolute top-4 left-0 w-full h-0.5 bg-gray-100" />
                <div className="absolute top-4 left-0 h-0.5 bg-amber transition-all" style={{ width: `${(idx / (steps.length - 1)) * 100}%` }} />
                {steps.map((s, i) => (
                  <div key={s} className="relative z-10 flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${i <= idx ? "bg-amber text-navy" : "bg-white border-2 border-gray-200 text-gray-300"}`}>
                      {i < idx ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider mt-1.5 text-gray-500">{s.replace("_", " ")}</span>
                  </div>
                ))}
              </div>
            )}
            {result.notes && <InfoNote tone="blue"><strong>Message from your specialist:</strong> {result.notes}</InfoNote>}
            <p className="text-xs text-gray-400 mt-4">Submitted {new Date(result.createdAt).toLocaleString()} · Updated {new Date(result.updatedAt).toLocaleString()}</p>
          </div>
          <ReviewGroup title="Your submission">
            {Object.entries(result.summary).filter(([, v]) => v).map(([k, v]) => <ReviewRow key={k} label={k} value={v} />)}
          </ReviewGroup>
          <p className="text-sm text-gray-500 text-center">Questions? Call <a href={site.phoneHref} className="font-bold text-navy">{site.phone}</a> and quote your reference number.</p>
        </motion.div>
      )}
    </div>
  );
}
