'use client';

import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react';

interface FieldProps {
  /** Identifica o campo (usado para foco no primeiro erro). */
  name: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
}

function Field({ name, label, error, hint, required, children, hintId, errorId }: FieldProps & { children: React.ReactNode; hintId: string; errorId: string }) {
  return (
    <div className="field">
      <label className="form-label" htmlFor={`field-${name}`}>
        <span className="field-label">{label}{required && <i aria-hidden="true"> *</i>}</span>
      </label>
      {children}
      {hint && !error && <small id={hintId} className="field-hint">{hint}</small>}
      {error && <small id={errorId} className="field-error" role="alert">{error}</small>}
    </div>
  );
}

export function TextField({ name, label, error, hint, required, ...input }: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  const uid = useId();
  const hintId = `${uid}-hint`;
  const errorId = `${uid}-error`;
  return (
    <Field {...{ name, label, error, hint, required, hintId, errorId }}>
      <input
        {...input}
        id={`field-${name}`}
        name={name}
        className="field-control"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
      />
    </Field>
  );
}

export function TextAreaField({ name, label, error, hint, required, ...input }: FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const uid = useId();
  const hintId = `${uid}-hint`;
  const errorId = `${uid}-error`;
  return (
    <Field {...{ name, label, error, hint, required, hintId, errorId }}>
      <textarea
        rows={4}
        {...input}
        id={`field-${name}`}
        name={name}
        className="field-control"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
      />
    </Field>
  );
}
