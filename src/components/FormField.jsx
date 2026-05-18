export function FormField({ label, error, children }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-mono text-slate-400 uppercase tracking-wider">
        {label}
      </label>
      {children}
      {error && <p className="text-xs text-red-400 font-mono">{error}</p>}
    </div>
  );
}

const inputClass =
  "bg-slate-900 border border-slate-700 text-slate-100 text-sm font-mono px-3 py-2 rounded-lg focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/20 placeholder-slate-600 transition-all w-full";

export function TextInput({ error, ...props }) {
  return (
    <input
      {...props}
      className={`${inputClass} ${error ? "border-red-500 focus:border-red-500" : ""}`}
    />
  );
}

export function TextArea({ error, ...props }) {
  return (
    <textarea
      {...props}
      rows={3}
      className={`${inputClass} resize-none ${error ? "border-red-500 focus:border-red-500" : ""}`}
    />
  );
}

export function SelectInput({ error, options = [], ...props }) {
  return (
    <select
      {...props}
      className={`${inputClass} ${error ? "border-red-500 focus:border-red-500" : ""}`}
    >
      <option value="">Select category…</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}