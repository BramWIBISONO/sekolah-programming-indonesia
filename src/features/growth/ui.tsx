import React from 'react';

/** Shared form controls for the growth forms, so every field looks and behaves the same. */
export const inputClass = (hasError: boolean) =>
  `w-full h-12 px-3.5 text-sm text-[#0B1220] bg-[#F3F7FF] border rounded-xl outline-none transition-colors placeholder:text-[#8A9BB8] hover:border-[#A9C6FF] focus:bg-white focus:border-[#1870FF] focus:ring-4 focus:ring-[#1870FF]/15 disabled:opacity-60 ${
    hasError ? 'border-red-400 bg-red-50/40' : 'border-[#DCE7FB]'
  }`;

export const textareaClass = (hasError: boolean) => `${inputClass(hasError)} h-auto min-h-[120px] py-3 leading-relaxed resize-y`;

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  /** Word shown after an optional field's label. */
  optionalLabel?: string;
  children: (props: { id: string; 'aria-invalid': boolean; 'aria-describedby'?: string }) => React.ReactNode;
}

export const Field: React.FC<FieldProps> = ({ id, label, required, error, hint, optionalLabel = 'opsional', children }) => {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  return (
    <div>
      <label htmlFor={id} className="block text-[13px] font-bold text-[#0B1220] dark:text-slate-100 mb-1.5">
        {label}
        {required ? <span className="text-red-500" aria-hidden="true"> *</span> : <span className="font-medium text-slate-500"> ({optionalLabel})</span>}
      </label>
      {children({ id, 'aria-invalid': !!error, 'aria-describedby': describedBy })}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-semibold text-red-600">{error}</p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-slate-500">{hint}</p>
      ) : null}
    </div>
  );
};

interface CheckProps {
  id: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  error?: string;
  children: React.ReactNode;
}

export const CheckField: React.FC<CheckProps> = ({ id, checked, onChange, error, children }) => (
  <div>
    <label htmlFor={id} className="flex items-start gap-3 cursor-pointer">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className="mt-0.5 h-5 w-5 shrink-0 rounded border-[#B9CCF2] accent-[#1870FF] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF] focus-visible:ring-offset-2"
      />
      <span className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">{children}</span>
    </label>
    {error && <p id={`${id}-error`} role="alert" className="mt-1.5 ml-8 text-xs font-semibold text-red-600">{error}</p>}
  </div>
);

export const primaryButtonClass =
  'inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-[#1870FF] hover:bg-[#1059D4] text-white font-bold text-[15px] shadow-[0_12px_24px_-12px_rgba(24,112,255,0.8)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF] focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed';

export const secondaryButtonClass =
  'inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl border-2 border-[#1870FF] text-[#1870FF] hover:bg-[#1870FF] hover:text-white font-bold text-[15px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF] focus-visible:ring-offset-2';
