import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Home, LayoutGrid, Phone, Search, MessageSquare, X, Truck, ShieldCheck, CheckCircle2, FileText, Users, MapPin, ClipboardCheck, AlertCircle, ChevronRight } from "lucide-react";
import { navigate, useRoute } from "../lib/router";
import { site } from "../config/site";

const SERVICES = [
  { icon: Truck, title: "New USDOT Number", to: "/info/dot-number" },
  { icon: ShieldCheck, title: "Operating Authority (MC)", to: "/operating-authority" },
  { icon: CheckCircle2, title: "UCR Registration", to: "/info/ucr" },
  { icon: FileText, title: "MCS-150 Update", to: "/info/mcs-150" },
  { icon: Users, title: "BOC-3 Process Agent", to: "/info/boc-3" },
  { icon: MapPin, title: "California CA Number", to: "/info/ca-number" },
  { icon: ClipboardCheck, title: "Clearinghouse", to: "/info/clearinghouse" },
  { icon: AlertCircle, title: "Safety Audit Help", to: "/info/safety-audit" },
];

/**
 * App-style bottom navigation, shown on screens < md.
 * Sits above the iOS home indicator via env(safe-area-inset-bottom).
 */
export default function BottomNav({ onChat }: { onChat: () => void }) {
  const route = useRoute();
  const [sheet, setSheet] = useState(false);
  const first = route.segments[0] || "";
  const active = (k: string) =>
    (k === "home" && first === "") ||
    (k === "services" && (first === "info" || first === "operating-authority" || ["usdot", "ucr", "mcs-150", "boc-3", "ca-number", "clearinghouse", "safety-audit"].includes(first))) ||
    (k === "status" && first === "status") ||
    (k === "request" && first === "request");

  const Item = ({ k, icon: Icon, label, onClick }: { k: string; icon: typeof Home; label: string; onClick: () => void }) => {
    const on = active(k) || (k === "services" && sheet);
    return (
      <button onClick={onClick} className="flex-1 flex flex-col items-center justify-center py-2 min-w-0 relative" aria-label={label} aria-current={on ? "page" : undefined}>
        <div className={`px-4 py-1 rounded-full transition-colors ${on ? "bg-amber/15" : ""}`}>
          <Icon className={`w-5 h-5 ${on ? "text-amber" : "text-gray-400"}`} strokeWidth={on ? 2.5 : 2} />
        </div>
        <span className={`text-[10px] font-bold mt-0.5 ${on ? "text-navy" : "text-gray-400"}`}>{label}</span>
      </button>
    );
  };

  return (
    <>
      <AnimatePresence>
        {sheet && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSheet(false)} className="md:hidden fixed inset-0 bg-navy/50 backdrop-blur-sm z-[60]" />
            <motion.div
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="md:hidden fixed bottom-0 left-0 right-0 z-[70] bg-white rounded-t-3xl shadow-2xl max-h-[80vh] overflow-y-auto"
              style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 5rem)" }}
            >
              <div className="sticky top-0 bg-white pt-3 pb-2 px-5 flex items-center justify-between border-b border-gray-100">
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-10 h-1 rounded-full bg-gray-200" />
                <h3 className="font-black text-navy text-lg mt-2">All services</h3>
                <button onClick={() => setSheet(false)} className="p-2 -mr-2 text-gray-400 mt-2" aria-label="Close"><X className="w-5 h-5" /></button>
              </div>
              <div className="p-3 grid grid-cols-1 gap-1">
                {SERVICES.map((s) => (
                  <button key={s.to} onClick={() => { setSheet(false); navigate(s.to); }} className="flex items-center gap-3 p-3 rounded-2xl hover:bg-gray-50 active:bg-gray-100 text-left">
                    <div className="w-10 h-10 rounded-xl bg-amber/10 flex items-center justify-center flex-shrink-0"><s.icon className="w-5 h-5 text-amber" /></div>
                    <span className="font-bold text-navy flex-1">{s.title}</span>
                    <ChevronRight className="w-4 h-4 text-gray-300" />
                  </button>
                ))}
              </div>
              <div className="px-5 pt-2">
                <a href={site.phoneHref} className="w-full bg-navy text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4 text-amber" /> Call {site.phone}
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-[65] bg-white/95 backdrop-blur border-t border-gray-100 shadow-[0_-4px_20px_rgba(10,31,68,0.06)]"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        aria-label="Primary"
      >
        <div className="flex items-stretch">
          <Item k="home" icon={Home} label="Home" onClick={() => { setSheet(false); navigate("/"); }} />
          <Item k="services" icon={LayoutGrid} label="Services" onClick={() => setSheet((s) => !s)} />
          <button onClick={() => { setSheet(false); onChat(); }} className="flex-1 flex flex-col items-center justify-center -mt-5" aria-label="Chat with an agent">
            <div className="w-14 h-14 rounded-full bg-amber shadow-lg shadow-amber/40 flex items-center justify-center border-4 border-white">
              <MessageSquare className="w-6 h-6 text-navy" />
            </div>
            <span className="text-[10px] font-bold mt-0.5 text-navy">Chat</span>
          </button>
          <Item k="status" icon={Search} label="Status" onClick={() => { setSheet(false); navigate("/status"); }} />
          <a href={site.phoneHref} className="flex-1 flex flex-col items-center justify-center py-2" aria-label={`Call ${site.phone}`}>
            <div className="px-4 py-1"><Phone className="w-5 h-5 text-gray-400" /></div>
            <span className="text-[10px] font-bold mt-0.5 text-gray-400">Call</span>
          </a>
        </div>
      </nav>
    </>
  );
}
