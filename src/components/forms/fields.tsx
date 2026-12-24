import { useId, type ComponentProps, type ReactNode } from 'react';
import { cx } from '@/utils';

interface Base { label: string; error?: string; hint?: string; optional?: boolean; className?: string }

function Shell({ label, error, hint, optional, className, id, children }: Base & { id: string; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block font-medium">{label}{optional && <span className="font-normal text-charcoal/70"> (optional)</span>}</label>
      {hint && <p id={`${id}-hint`} className="mt-1 text-[0.93rem] text-charcoal/70">{hint}</p>}
      {children}
      {error && <p id={`${id}-error`} className="mt-2 text-[0.93rem] font-medium text-[#9a3324]">{error}</p>}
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
  return <Shell {...{ label, error, hint, optional, className, id }}><textarea id={id} rows={5} className="field resize-y" aria-invalid={!!error} aria-describedby={describe(id, hint, error)} {...rest} /></Shell>;
}
export function SelectField({ label, error, hint, optional, className, children, ...rest }: Base & Omit<ComponentProps<'select'>, 'className'>) {
  const id = useId();
  return <Shell {...{ label, error, hint, optional, className, id }}><select id={id} className="field" aria-invalid={!!error} aria-describedby={describe(id, hint, error)} {...rest}>{children}</select></Shell>;
}
export function ChoiceField({ label, name, options, value, onChange, error }: { label: string; name: string; options: string[]; value: string; onChange: (v: string) => void; error?: string }) {
  return (
    <fieldset>
      <legend className="font-medium">{label}</legend>
      <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
        {options.map((o) => (
          <label key={o} className={cx('grid min-h-13 cursor-pointer place-items-center px-2 text-center ring-1 ring-inset transition-colors duration-300 has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-bronze', value === o ? 'bg-forest text-ivory ring-forest' : 'ring-charcoal/40 hover:ring-charcoal')}>
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} className="sr-only" />{o}
          </label>
        ))}
      </div>
      {error && <p className="mt-2 text-[0.93rem] font-medium text-[#9a3324]">{error}</p>}
    </fieldset>
  );
}
