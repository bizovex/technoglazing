import { useRef, useState } from 'react';
import type { Errors } from '@/utils/validation';

type Rules<T> = Partial<{ [K in keyof T]: (v: string) => string | undefined }>;

/** Minimal form state: validates on submit, then live once a field has been checked. */
export function useForm<T extends Record<string, string>>(initial: T, rules: Rules<T>) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Errors<T>>({});
  const formRef = useRef<HTMLFormElement>(null);

  const set = (key: keyof T, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: rules[key]?.(value) }));
  };
  const field = (key: keyof T & string) => ({
    name: key,
    value: values[key],
    error: errors[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => set(key, e.target.value),
    onBlur: () => { if (values[key]) setErrors((e) => ({ ...e, [key]: rules[key]?.(values[key]) })); },
  });
  const validate = () => {
    const next: Errors<T> = {};
    (Object.keys(rules) as (keyof T)[]).forEach((k) => { const m = rules[k]?.(values[k]); if (m) next[k] = m; });
    setErrors(next);
    const ok = Object.keys(next).length === 0;
    if (!ok) requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
    return ok;
  };
  const reset = () => { setValues(initial); setErrors({}); };
  return { values, errors, set, field, validate, reset, formRef };
}
