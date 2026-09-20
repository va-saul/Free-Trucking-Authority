import { useEffect, useMemo, useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Lock, LogOut, RefreshCw, Download, Search, ChevronDown, ChevronUp, Loader2, Save, Mail, Phone } from "lucide-react";
import { TextInput, Select, TextArea, InfoNote } from "./ui/Form";
import { STATUS_LABELS } from "../services/submissionService";

/**
 * Internal dashboard for the filing team at #/admin.
 * Protected by ADMIN_TOKEN on the server – the token is kept in sessionStorage only.
 */
interface Submission {
  reference: string;
  service: string;
  serviceLabel: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  contact: { firstName: string; lastName: string; email: string; phone: string };
  summary: Record<string, string>;
  data: Record<string, unknown>;
  publicNotes?: string;
  internalNotes?: string;
}

const TOKEN_KEY = "fta.adminToken";
const STATUSES = ["received", "in_review", "awaiting_customer", "filed", "completed", "cancelled"];

const badge: Record<string, string> = {
  received: "bg-blue-100 text-blue-800",
  in_review: "bg-amber/20 text-amber-800",
  awaiting_customer: "bg-orange-100 text-orange-800",
  filed: "bg-purple-100 text-purple-800",
  completed: "bg-green-100 text-green-800",
  cancelled: "bg-gray-200 text-gray-600",
};

async function api<T>(path: string, token: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(path, { ...init, headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}`, ...(init.headers || {}) } });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(body.error || `Request failed (${res.status})`), { status: res.status });
  return body as T;
}

export default function AdminDashboard() {
  const [token, setToken] = useState(() => sessionStorage.getItem(TOKEN_KEY) || "");
  const [draftToken, setDraftToken] = useState("");
  const [rows, setRows] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("");
  const [status, setStatus] = useState("");
  const [open, setOpen] = useState<string | null>(null);

  const load = async (t = token) => {
    if (!t) return;
    setLoading(true);
    setError("");
    try {
      setRows(await api<Submission[]>("/api/admin/submissions", t));
    } catch (e: any) {
      setError(e.message);
      if (e.status === 401) { sessionStorage.removeItem(TOKEN_KEY); setToken(""); }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); /* eslint-disable-line react-hooks/exhaustive-deps */ }, [token]);

  const login = (e: FormEvent) => {
    e.preventDefault();
    const t = draftToken.trim();
    if (!t) return;
    sessionStorage.setItem(TOKEN_KEY, t);
    setToken(t);
  };

  const logout = () => { sessionStorage.removeItem(TOKEN_KEY); setToken(""); setRows([]); };

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    return rows.filter((r) =>
      (!status || r.status === status) &&
      (!q || [r.reference, r.serviceLabel, r.contact.firstName, r.contact.lastName, r.contact.email, r.contact.phone, ...Object.values(r.summary || {})].join(" ").toLowerCase().includes(q)),
    );
  }, [rows, filter, status]);

  const counts = useMemo(() => rows.reduce<Record<string, number>>((a, r) => ({ ...a, [r.status]: (a[r.status] || 0) + 1 }), {}), [rows]);

  const downloadCsv = async () => {
    const res = await fetch("/api/admin/submissions.csv", { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) { setError("CSV export failed"); return; }
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = Object.assign(document.createElement("a"), { href: url, download: `submissions-${new Date().toISOString().slice(0, 10)}.csv` });
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!token) {
    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <div className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-navy/5 p-6 sm:p-8">
          <div className="w-12 h-12 rounded-2xl bg-navy text-amber flex items-center justify-center mb-4"><Lock className="w-6 h-6" /></div>
          <h1 className="text-2xl font-black text-navy mb-1">Team sign-in</h1>
          <p className="text-sm text-gray-500 mb-6">Enter the admin token configured on the server (<code className="font-mono text-xs">ADMIN_TOKEN</code>).</p>
          <form onSubmit={login} className="space-y-4">
            <TextInput label="Admin token" type="password" value={draftToken} onChange={(e) => setDraftToken(e.target.value)} autoComplete="current-password" required />
            {error && <InfoNote tone="red">{error}</InfoNote>}
            <button type="submit" className="w-full bg-navy text-white font-bold py-3.5 rounded-xl hover:bg-navy/90">Sign in</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-navy">Submissions</h1>
          <p className="text-sm text-gray-500">{rows.length} total · {counts.received || 0} new · {counts.in_review || 0} in review · {counts.awaiting_customer || 0} waiting on customer</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => load()} className="p-2.5 rounded-xl border border-gray-200 hover:bg-gray-50" aria-label="Refresh" title="Refresh">
            <RefreshCw className={`w-4 h-4 text-navy ${loading ? "animate-spin" : ""}`} />
          </button>
          <button onClick={downloadCsv} className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 text-sm font-bold text-navy">
            <Download className="w-4 h-4" /> CSV
          </button>
          <button onClick={logout} className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 text-sm font-bold text-gray-500">
            <LogOut className="w-4 h-4" /> Sign out
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-[1fr_220px] gap-3 mb-4">
        <TextInput icon={<Search className="w-4 h-4" />} placeholder="Search reference, name, email, USDOT…" value={filter} onChange={(e) => setFilter(e.target.value)} />
        <Select value={status} onChange={(e) => setStatus(e.target.value)} placeholder="All statuses" options={STATUSES.map((s) => ({ value: s, label: STATUS_LABELS[s] }))} />
      </div>

      {error && <div className="mb-4"><InfoNote tone="red">{error}</InfoNote></div>}

      {loading && rows.length === 0 ? (
        <div className="py-20 flex justify-center"><Loader2 className="w-6 h-6 animate-spin text-amber" /></div>
      ) : filtered.length === 0 ? (
        <div className="py-20 text-center text-gray-400">No submissions{rows.length ? " match your filter" : " yet"}.</div>
      ) : (
        <div className="space-y-2">
          {filtered.map((r) => (
            <Row key={r.reference} row={r} open={open === r.reference} onToggle={() => setOpen(open === r.reference ? null : r.reference)} token={token}
              onSaved={(u) => setRows((prev) => prev.map((x) => (x.reference === u.reference ? u : x)))} />
          ))}
        </div>
      )}
    </div>
  );
}

function Row({ row, open, onToggle, token, onSaved }: { row: Submission; open: boolean; onToggle: () => void; token: string; onSaved: (r: Submission) => void }) {
  const [status, setStatus] = useState(row.status);
  const [publicNotes, setPublicNotes] = useState(row.publicNotes || "");
  const [internalNotes, setInternalNotes] = useState(row.internalNotes || "");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const dirty = status !== row.status || publicNotes !== (row.publicNotes || "") || internalNotes !== (row.internalNotes || "");

  const save = async () => {
    setSaving(true);
    setMsg("");
    try {
      const updated = await api<Submission>(`/api/admin/submissions/${encodeURIComponent(row.reference)}`, token, { method: "PATCH", body: JSON.stringify({ status, publicNotes, internalNotes }) });
      onSaved(updated);
      setMsg("Saved");
    } catch (e: any) {
      setMsg(e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <button onClick={onToggle} className="w-full text-left px-4 py-3 grid grid-cols-[1fr_auto] sm:grid-cols-[150px_1fr_1fr_auto_auto] gap-x-4 gap-y-1 items-center hover:bg-gray-50">
        <span className="font-mono text-sm font-bold text-navy">{row.reference}</span>
        <span className="text-sm text-navy font-semibold sm:order-none order-3 col-span-2 sm:col-span-1">{row.serviceLabel}</span>
        <span className="text-sm text-gray-600 truncate sm:order-none order-4 col-span-2 sm:col-span-1">{row.contact.firstName} {row.contact.lastName} · {row.contact.email}</span>
        <span className={`text-[11px] font-black px-2.5 py-1 rounded-full whitespace-nowrap ${badge[row.status] || "bg-gray-100"}`}>{STATUS_LABELS[row.status] || row.status}</span>
        <span className="hidden sm:flex items-center gap-2 text-xs text-gray-400 whitespace-nowrap">{new Date(row.createdAt).toLocaleDateString()} {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}</span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="border-t border-gray-100 p-4 grid lg:grid-cols-2 gap-6">
              <div>
                <div className="flex flex-wrap gap-3 mb-4 text-sm">
                  <a href={`mailto:${row.contact.email}?subject=${encodeURIComponent(`${row.serviceLabel} – ${row.reference}`)}`} className="flex items-center gap-1.5 text-navy font-bold hover:text-amber"><Mail className="w-4 h-4" /> {row.contact.email}</a>
                  <a href={`tel:${row.contact.phone.replace(/\D/g, "")}`} className="flex items-center gap-1.5 text-navy font-bold hover:text-amber"><Phone className="w-4 h-4" /> {row.contact.phone}</a>
                </div>
                <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Summary</h3>
                <dl className="divide-y divide-gray-100 text-sm">
                  {Object.entries(row.summary || {}).map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[40%_1fr] gap-3 py-1.5">
                      <dt className="text-gray-500">{k}</dt>
                      <dd className="text-navy font-medium break-words">{v || "—"}</dd>
                    </div>
                  ))}
                </dl>
                <details className="mt-4">
                  <summary className="text-xs font-bold text-gray-400 cursor-pointer">Raw form data</summary>
                  <pre className="mt-2 text-[11px] bg-gray-50 rounded-xl p-3 overflow-auto max-h-72">{JSON.stringify(row.data, null, 2)}</pre>
                </details>
              </div>
              <div className="space-y-4">
                <Select label="Status" value={status} onChange={(e) => setStatus(e.target.value)} placeholder="" options={STATUSES.map((s) => ({ value: s, label: STATUS_LABELS[s] }))} />
                <TextArea label="Message to customer" hint="Shown on their status page" rows={3} value={publicNotes} onChange={(e) => setPublicNotes(e.target.value)} placeholder="e.g. We need a copy of your insurance certificate – please reply to our email." />
                <TextArea label="Internal notes" hint="Team only" rows={3} value={internalNotes} onChange={(e) => setInternalNotes(e.target.value)} />
                <div className="flex items-center gap-3">
                  <button onClick={save} disabled={!dirty || saving} className="flex items-center gap-2 bg-navy text-white font-bold px-5 py-2.5 rounded-xl hover:bg-navy/90 disabled:opacity-40">
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save
                  </button>
                  {msg && <span className={`text-sm font-bold ${msg === "Saved" ? "text-green-600" : "text-red-600"}`}>{msg}</span>}
                </div>
                <p className="text-xs text-gray-400">Last updated {new Date(row.updatedAt).toLocaleString()}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
