import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { AlertCircle, Info, Loader2, Search } from "lucide-react";
import { lookupCarrier, CarrierData } from "../services/dotService";
import { BRAND } from "../brand";

/**
 * Free readiness check for visitors who already applied (Handbook Step 28:
 * route "Already applied" visitors to readiness help).
 *
 * Reads public FMCSA SAFER data (USDOT or MC number) so a carrier can see
 * where they stand — MCS-150 currency, operating status, fleet on record —
 * before talking to a QP representative.
 */

type LookupType = "dot" | "mc";

const RESULT_ROWS: { label: string; get: (d: CarrierData) => string }[] = [
  { label: "Legal name", get: (d) => d.legalName },
  { label: "DBA", get: (d) => d.dbaName },
  { label: "Entity type", get: (d) => d.entityType },
  { label: "USDOT number", get: (d) => d.usdotNumber },
  { label: "MC number", get: (d) => d.mcNumber },
  { label: "Physical address", get: (d) => d.physicalAddress },
  { label: "Phone", get: (d) => d.phone },
  { label: "Power units", get: (d) => d.powerUnits },
  { label: "MCS-150 last updated", get: (d) => d.mcs150LastUpdate },
  { label: "Operating status", get: (d) => d.oos },
  { label: "Mileage (last report)", get: (d) => d.mileage },
];

export default function CarrierLookup() {
  const [type, setType] = useState<LookupType>("dot");
  const [number, setNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<CarrierData | null>(null);

  // Lookup now runs server-side via /api/carrier (FMCSA), so it is always available.
  const configured = true;

  const handleLookup = async (e: FormEvent) => {
    e.preventDefault();
    const clean = number.trim();
    if (!clean) {
      setError(`Enter your ${type === "dot" ? "USDOT" : "MC"} number first.`);
      return;
    }
    if (!configured) {
      setError("");
      return;
    }
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const data = await lookupCarrier(clean, type);
      setResult(data);
    } catch (err: any) {
      setError(
        err?.message ||
          `We couldn't find that ${type === "dot" ? "USDOT" : "MC"} number. Double-check it, or call ${BRAND.phoneDisplay} and we'll check it with you.`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm">
      <div className="flex items-center space-x-3 mb-2">
        <Search className="w-6 h-6 text-amber" />
        <h3 className="text-2xl font-bold text-navy">Free Readiness Check</h3>
      </div>
      <p className="text-sm text-gray-500 mb-6 leading-relaxed">
        Enter your USDOT or MC number to pull the public FMCSA record for your
        company — see your MCS-150 status, operating status and what's on file
        before your consultation.
      </p>

      <div className="flex items-center gap-2 mb-3">
        {(["dot", "mc"] as LookupType[]).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setType(t)}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
              type === t
                ? "bg-navy text-white"
                : "bg-gray-100 text-navy/60 hover:bg-gray-200"
            }`}
          >
            {t === "dot" ? "USDOT #" : "MC #"}
          </button>
        ))}
      </div>

      <form onSubmit={handleLookup} className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          inputMode="numeric"
          value={number}
          onChange={(e) => {
            setNumber(e.target.value);
            setError("");
          }}
          placeholder={type === "dot" ? "e.g. 1234567" : "e.g. 123456"}
          className="flex-1 px-4 py-3 rounded-xl border border-gray-200 text-navy placeholder:text-gray-400 outline-none focus:border-amber transition-colors"
        />
        <button
          type="submit"
          disabled={loading || !configured}
          className="bg-amber text-navy font-black py-3 px-6 rounded-xl hover:bg-amber/90 transition-all flex items-center justify-center space-x-2 disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Checking…</span>
            </>
          ) : (
            <span>Check My Status</span>
          )}
        </button>
      </form>

      {error && (
        <div className="mt-4 flex items-start space-x-2 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl p-4">
          <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {!configured && (
        <div className="mt-4 flex items-start space-x-2 text-sm text-navy/70 bg-amber/10 border border-amber/20 rounded-xl p-4">
          <Info className="w-4 h-4 mt-0.5 flex-shrink-0 text-amber" />
          <p>
            The look-up service isn't connected in this preview yet. In the
            meantime, call{" "}
            <a href={`tel:${BRAND.phoneTel}`} className="font-bold hover:underline">
              {BRAND.phoneDisplay}
            </a>{" "}
            and a QP representative will run the check with you.
          </p>
        </div>
      )}

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 border-t border-gray-100 pt-6"
        >
          <h4 className="font-bold text-navy mb-4">
            FMCSA record for {type === "dot" ? "USDOT" : "MC"} {number}
          </h4>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
            {RESULT_ROWS.map(({ label, get }) => {
              const value = get(result);
              return (
                <div key={label} className="flex flex-col">
                  <dt className="text-xs font-bold uppercase tracking-wider text-navy/50">
                    {label}
                  </dt>
                  <dd className="text-sm text-navy font-medium">{value || "—"}</dd>
                </div>
              );
            })}
          </dl>
          <p className="mt-4 text-xs text-gray-400 leading-relaxed">
            This is public FMCSA SAFER data. See something out of date — like an
            overdue MCS-150? Mention it in your consultation and QP will walk you
            through fixing it.
          </p>
        </motion.div>
      )}
    </div>
  );
}
