import { ReactNode, InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes, useId } from "react";
import { Check, AlertCircle, ArrowLeft, ArrowRight, Loader2 } from "lucide-react";

const inputBase =
  "w-full p-3 rounded-xl border bg-white text-navy placeholder:text-gray-400 outline-none transition-all focus:border-amber focus:ring-2 focus:ring-amber/20 disabled:bg-gray-50 disabled:text-gray-500";

export function FieldLabel({ children, required, hint, htmlFor }: { children: ReactNode; required?: boolean; hint?: string; htmlFor?: string }) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-bold text-navy mb-1.5">
      {children} {required && <span className="text-red-500">*</span>}
      {hint && <span className="block text-xs font-normal text-gray-500 mt-0.5">{hint}</span>}
    </label>
  );
}

export function FieldError({ error }: { error?: string }) {
  if (!error) return null;
  return (
    <p className="text-red-500 text-xs mt-1.5 flex items-center">
      <AlertCircle className="w-3 h-3 mr-1 flex-shrink-0" /> {error}
    </p>
  );
}

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: ReactNode;
  error?: string;
  hint?: string;
  icon?: ReactNode;
  wrapperClassName?: string;
}
export function TextInput({ label, error, hint, icon, required, wrapperClassName = "", className = "", id, ...rest }: TextInputProps) {
  const autoId = useId();
  const inputId = id || autoId;
  return (
    <div className={wrapperClassName}>
      {label && <FieldLabel htmlFor={inputId} required={required} hint={hint}>{label}</FieldLabel>}
      <div className="relative">
        {icon && <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">{icon}</div>}
        <input
          id={inputId}
          required={required}
          aria-invalid={Boolean(error) || undefined}
          className={`${inputBase} ${icon ? "pl-11" : ""} ${error ? "border-red-300" : "border-gray-200"} ${className}`}
          {...rest}
        />
      </div>
      <FieldError error={error} />
    </div>
  );
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: ReactNode;
  error?: string;
  hint?: string;
  options: { value: string; label: string }[];
  placeholder?: string;
  wrapperClassName?: string;
}
export function Select({ label, error, hint, options, placeholder = "Select…", required, wrapperClassName = "", className = "", id, ...rest }: SelectProps) {
  const autoId = useId();
  const selectId = id || autoId;
  return (
    <div className={wrapperClassName}>
      {label && <FieldLabel htmlFor={selectId} required={required} hint={hint}>{label}</FieldLabel>}
      <select id={selectId} required={required} aria-invalid={Boolean(error) || undefined} className={`${inputBase} ${error ? "border-red-300" : "border-gray-200"} ${className}`} {...rest}>
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      <FieldError error={error} />
    </div>
  );
}

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: ReactNode;
  error?: string;
  hint?: string;
  wrapperClassName?: string;
}
export function TextArea({ label, error, hint, required, wrapperClassName = "", className = "", id, ...rest }: TextAreaProps) {
  const autoId = useId();
  const areaId = id || autoId;
  return (
    <div className={wrapperClassName}>
      {label && <FieldLabel htmlFor={areaId} required={required} hint={hint}>{label}</FieldLabel>}
      <textarea id={areaId} required={required} aria-invalid={Boolean(error) || undefined} rows={4} className={`${inputBase} ${error ? "border-red-300" : "border-gray-200"} ${className}`} {...rest} />
      <FieldError error={error} />
    </div>
  );
}

export function Checkbox({ id, checked, onChange, children, error }: { id: string; checked: boolean; onChange: (v: boolean) => void; children: ReactNode; error?: string }) {
  return (
    <div>
      <label htmlFor={id} className="flex items-start space-x-3 cursor-pointer select-none">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-0.5 w-5 h-5 accent-amber rounded flex-shrink-0"
        />
        <span className="text-sm text-gray-600 leading-relaxed">{children}</span>
      </label>
      <FieldError error={error} />
    </div>
  );
}

/** Card-style radio group used for selecting one option. */
export function OptionCards<T extends string>({
  options, value, onChange, columns = 2, multiple = false, values = [],
}: {
  options: { id: T; title: string; description?: string; icon?: ReactNode; badge?: string }[];
  value?: T;
  values?: T[];
  onChange: (v: T) => void;
  columns?: 1 | 2 | 3;
  multiple?: boolean;
}) {
  const cols = columns === 1 ? "grid-cols-1" : columns === 3 ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-1 sm:grid-cols-2";
  return (
    <div className={`grid ${cols} gap-3`}>
      {options.map((o) => {
        const active = multiple ? values.includes(o.id) : value === o.id;
        return (
          <button
            key={o.id}
            type="button"
            onClick={() => onChange(o.id)}
            className={`relative flex items-start p-4 rounded-2xl border-2 text-left transition-all ${
              active ? "border-amber bg-amber/5 ring-4 ring-amber/10" : "border-gray-100 hover:border-gray-300 bg-white"
            }`}
          >
            {o.icon && (
              <div className={`p-2.5 rounded-xl mr-3 flex-shrink-0 ${active ? "bg-amber text-navy" : "bg-gray-100 text-gray-400"}`}>{o.icon}</div>
            )}
            <div className="flex-1 min-w-0 pr-6">
              <p className="font-bold text-navy text-sm sm:text-base">{o.title}</p>
              {o.description && <p className="text-xs sm:text-sm text-gray-500 mt-0.5">{o.description}</p>}
              {o.badge && <span className="inline-block mt-2 text-[11px] font-bold px-2 py-0.5 rounded-full bg-navy/5 text-navy">{o.badge}</span>}
            </div>
            <div className={`absolute top-3 right-3 w-5 h-5 rounded-full border-2 flex items-center justify-center ${active ? "bg-amber border-amber" : "border-gray-300"}`}>
              {active && <Check className="w-3 h-3 text-navy" strokeWidth={3} />}
            </div>
          </button>
        );
      })}
    </div>
  );
}

/** Simple yes/no toggle row. */
export function YesNo({ label, value, onChange, hint }: { label: ReactNode; value: boolean | null; onChange: (v: boolean) => void; hint?: string }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-gray-50 rounded-xl">
      <div>
        <p className="font-bold text-navy text-sm">{label}</p>
        {hint && <p className="text-xs text-gray-500 mt-0.5">{hint}</p>}
      </div>
      <div className="flex p-1 bg-white rounded-lg border border-gray-200 self-start sm:self-auto">
        {[true, false].map((v) => (
          <button
            key={String(v)}
            type="button"
            onClick={() => onChange(v)}
            className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all ${value === v ? "bg-navy text-white" : "text-gray-500 hover:text-navy"}`}
          >
            {v ? "Yes" : "No"}
          </button>
        ))}
      </div>
    </div>
  );
}

export function NumberStepper({ label, value, onChange, hint, min = 0 }: { label: ReactNode; value: number; onChange: (v: number) => void; hint?: string; min?: number }) {
  return (
    <div className="flex items-center justify-between gap-3 p-3 bg-gray-50 rounded-xl">
      <div className="min-w-0">
        <p className="font-bold text-navy text-sm">{label}</p>
        {hint && <p className="text-xs text-gray-500 mt-0.5">{hint}</p>}
      </div>
      <div className="flex items-center space-x-1 flex-shrink-0">
        <button type="button" onClick={() => onChange(Math.max(min, value - 1))} className="w-9 h-9 rounded-lg bg-white border border-gray-200 font-bold text-navy hover:border-amber">−</button>
        <input
          type="number"
          min={min}
          value={value}
          onChange={(e) => onChange(Math.max(min, parseInt(e.target.value || "0", 10)))}
          className="w-16 h-9 text-center rounded-lg border border-gray-200 font-bold text-navy outline-none focus:border-amber"
        />
        <button type="button" onClick={() => onChange(value + 1)} className="w-9 h-9 rounded-lg bg-white border border-gray-200 font-bold text-navy hover:border-amber">+</button>
      </div>
    </div>
  );
}

export function SectionTitle({ step, title, subtitle }: { step?: number | string; title: string; subtitle?: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-xl sm:text-2xl font-bold text-navy flex items-center gap-3">
        {step !== undefined && (
          <span className="w-8 h-8 rounded-full bg-amber/15 text-amber flex items-center justify-center text-sm font-black flex-shrink-0">{step}</span>
        )}
        {title}
      </h2>
      {subtitle && <p className="text-gray-500 text-sm mt-1.5">{subtitle}</p>}
    </div>
  );
}

/** Progress header used by every multi-step form. */
export function StepProgress({ steps, current }: { steps: string[]; current: number }) {
  return (
    <div className="bg-navy p-5 sm:p-8">
      <div className="flex justify-between items-center relative">
        <div className="absolute top-5 left-0 w-full h-0.5 bg-white/10 z-0" />
        <div
          className="absolute top-5 left-0 h-0.5 bg-amber z-0 transition-all duration-500"
          style={{ width: `${((current - 1) / Math.max(steps.length - 1, 1)) * 100}%` }}
        />
        {steps.map((title, i) => {
          const id = i + 1;
          return (
            <div key={title} className="relative z-10 flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${current >= id ? "bg-amber text-navy" : "bg-navy border-2 border-white/10 text-white/40"}`}>
                {current > id ? <Check className="w-5 h-5" strokeWidth={3} /> : id}
              </div>
              <span className={`mt-2 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-center ${current >= id ? "text-white" : "text-white/40"} ${steps.length > 4 ? "hidden sm:block" : ""}`}>
                {title}
              </span>
            </div>
          );
        })}
      </div>
      <p className={`text-center text-white/70 text-xs mt-3 ${steps.length > 4 ? "sm:hidden" : "hidden"}`}>
        Step {current} of {steps.length}: <span className="text-white font-bold">{steps[current - 1]}</span>
      </p>
    </div>
  );
}

export function FormNav({
  onBack, onNext, nextLabel = "Continue", backLabel = "Back", isFirst, isLast, loading, disabled,
}: {
  onBack: () => void; onNext: () => void; nextLabel?: string; backLabel?: string; isFirst?: boolean; isLast?: boolean; loading?: boolean; disabled?: boolean;
}) {
  return (
    <div className="mt-8 flex justify-between items-center pt-6 border-t border-gray-100 gap-3">
      <button
        type="button"
        onClick={onBack}
        className="px-4 sm:px-6 py-3 rounded-xl font-bold text-navy hover:bg-gray-100 transition-all flex items-center"
      >
        <ArrowLeft className="w-4 h-4 mr-2" /> {isFirst ? "Cancel" : backLabel}
      </button>
      <button
        type="button"
        onClick={onNext}
        disabled={loading || disabled}
        className={`px-6 sm:px-8 py-3 rounded-xl font-bold transition-all flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed ${
          isLast ? "bg-amber text-navy hover:bg-amber/90" : "bg-navy text-white hover:bg-navy/90"
        }`}
      >
        {loading && <Loader2 className="w-4 h-4 animate-spin" />}
        <span>{loading ? "Submitting…" : nextLabel}</span>
        {!loading && !isLast && <ArrowRight className="w-4 h-4" />}
      </button>
    </div>
  );
}

export function ReviewRow({ label, value }: { label: string; value?: ReactNode }) {
  const empty = value === undefined || value === null || value === "" || (Array.isArray(value) && value.length === 0);
  return (
    <div className="flex justify-between gap-4 border-b border-gray-200 py-2 text-sm last:border-0">
      <span className="text-gray-500 flex-shrink-0">{label}</span>
      <span className={`font-bold text-right ${empty ? "text-gray-400 font-normal italic" : "text-navy"}`}>
        {empty ? "Not provided" : Array.isArray(value) ? value.join(", ") : value}
      </span>
    </div>
  );
}

export function ReviewGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="bg-gray-50 rounded-2xl p-4 sm:p-5">
      <h4 className="font-black text-navy text-xs uppercase tracking-widest mb-2">{title}</h4>
      {children}
    </div>
  );
}

export function InfoNote({ children, tone = "amber" }: { children: ReactNode; tone?: "amber" | "blue" | "red" | "green" }) {
  const tones = {
    amber: "bg-amber/10 text-navy/80 border-amber/20",
    blue: "bg-blue-50 text-blue-900 border-blue-100",
    red: "bg-red-50 text-red-900 border-red-100",
    green: "bg-green-50 text-green-900 border-green-100",
  };
  return <div className={`p-4 rounded-xl border text-sm leading-relaxed ${tones[tone]}`}>{children}</div>;
}
