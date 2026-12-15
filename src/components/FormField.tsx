import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

interface FormFieldBaseProps {
  id: string;
  label: string;
  error?: string;
  helperText?: string;
}

type InputFieldProps = FormFieldBaseProps &
  InputHTMLAttributes<HTMLInputElement> & {
    as?: "input";
  };

type TextareaFieldProps = FormFieldBaseProps &
  TextareaHTMLAttributes<HTMLTextAreaElement> & {
    as: "textarea";
  };

type SelectFieldProps = FormFieldBaseProps &
  SelectHTMLAttributes<HTMLSelectElement> & {
    as: "select";
    children: React.ReactNode;
  };

export type FormFieldProps = InputFieldProps | TextareaFieldProps | SelectFieldProps;

const controlClasses =
  "w-full min-h-[46px] rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-2.5 text-[15px] text-[var(--color-text)] transition-colors duration-200 placeholder:text-[var(--color-placeholder)] hover:border-[var(--color-accent-soft)] focus:border-[var(--color-accent)]";

export function FormField(props: FormFieldProps) {
  const { id, label, error, helperText } = props;
  const describedBy = error ? `${id}-error` : helperText ? `${id}-helper` : undefined;

  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)]"
      >
        {label}
        {props.required && <span aria-hidden="true" className="ml-1 text-[var(--color-accent)]">*</span>}
      </label>

      {props.as === "textarea" ? (
        <textarea
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          rows={props.rows ?? 4}
          className={`${controlClasses} min-h-[104px] ${props.className ?? ""}`.trim()}
          value={props.value}
          onChange={props.onChange}
          name={props.name}
          required={props.required}
          placeholder={props.placeholder}
          disabled={props.disabled}
        />
      ) : props.as === "select" ? (
        <select
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={`${controlClasses} ${props.className ?? ""}`.trim()}
          value={props.value}
          onChange={props.onChange}
          name={props.name}
          required={props.required}
          disabled={props.disabled}
        >
          {props.children}
        </select>
      ) : (
        <input
          id={id}
          type={props.type ?? "text"}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={`${controlClasses} ${props.className ?? ""}`.trim()}
          value={props.value}
          onChange={props.onChange}
          name={props.name}
          required={props.required}
          placeholder={props.placeholder}
          min={props.min}
          max={props.max}
          disabled={props.disabled}
          autoComplete={props.autoComplete}
        />
      )}

      {helperText && !error && (
        <p id={`${id}-helper`} className="text-xs text-[var(--color-muted)]">
          {helperText}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs font-medium text-[var(--color-error)]">
          {error}
        </p>
      )}
    </div>
  );
}
