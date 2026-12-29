import { useId, type ComponentProps, type ReactNode } from 'react';
import { cx } from '@/utils';

interface Base { label: string; error?: string; hint?: string; optional?: boolean; className?: string }

function Shell({ label, error, hint, optional, className, id, children }: Base & { id: string; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block font-semibold">{label}{optional && <span className="font-normal opacity-70"> (optional)</span>}</label>
      {hint && <p id={`${id}-hint`} className="-mt-1 mb-2 text-[0.93rem] opacity-70">{hint}</p>}
      {children}
      {error && <p id={`${id}-error`} className="mt-2 text-[0.93rem] font-medium text-(--error)">{error}</p>}
    </div>
  );
}
const describe = (id: string, hint?: string, error?: string) => cx(hint && `${id}-hint`, error && `${id}-error`) || undefined;

export function TextField({ label, error, hint, optional, className, ...rest }: Base & Omit<ComponentProps<'input'>, 'className'>) {
  const id = useId();
  return <Shell {...{ label, error, hint, optional, className, id }}><input id={id} className="field" aria-invalid={!!error} aria-describedby={describe(id, hint, error)} {...rest} /></Shell>;
}
export function TextArea({ label, error, hint, optional, className, ...rest }: Base & Omit<ComponentProps<'textarea'>, 'className'>) {
  const id = useId();
  return <Shell {...{ label, error, hint, optional, className, id }}><textarea id={id} rows={4} className="field resize-y" aria-invalid={!!error} aria-describedby={describe(id, hint, error)} {...rest} /></Shell>;
}
export function SelectField({ label, error, hint, optional, className, children, ...rest }: Base & Omit<ComponentProps<'select'>, 'className'>) {
  const id = useId();
  return <Shell {...{ label, error, hint, optional, className, id }}><select id={id} className="field" aria-invalid={!!error} aria-describedby={describe(id, hint, error)} {...rest}>{children}</select></Shell>;
}
export function ChoiceField({ label, name, options, value, onChange, error }: { label: string; name: string; options: string[]; value: string; onChange: (v: string) => void; error?: string }) {
  return (
    <fieldset>
      <legend className="font-semibold">{label}</legend>
      <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
        {options.map((o) => (
          <label key={o} className={cx('grid min-h-13 cursor-pointer place-items-center px-2 text-center font-medium ring-1 ring-inset transition-colors duration-300 has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-yellow', value === o ? 'bg-yellow text-ink ring-yellow' : 'ring-current/40 hover:ring-current')}>
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} className="sr-only" />{o}
          </label>
        ))}
      </div>
      {error && <p className="mt-2 text-[0.93rem] font-medium text-(--error)">{error}</p>}
    </fieldset>
  );
}
