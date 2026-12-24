import { ImagePlus, X } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { cx } from '@/utils';

export interface Upload { id: string; file: File; url: string }
const MAX = 5;
const MAX_MB = 10;
const TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export function ImageUpload({ value, onChange }: { value: Upload[]; onChange: (u: Upload[]) => void }) {
  const id = useId();
  const [error, setError] = useState('');
  const [over, setOver] = useState(false);
  const urls = useRef(new Set<string>());
  useEffect(() => { const s = urls.current; return () => s.forEach((u) => URL.revokeObjectURL(u)); }, []);

  const add = (files: FileList | null) => {
    if (!files) return;
    const good: Upload[] = [];
    let msg = '';
    for (const file of files) {
      if (!TYPES.includes(file.type)) msg = `${file.name} was not added. Use JPG, PNG or WebP images.`;
      else if (file.size > MAX_MB * 1048576) msg = `${file.name} was not added. Each image must be under ${MAX_MB} MB.`;
      else if (value.length + good.length >= MAX) msg = `You can add up to ${MAX} images.`;
      else { const url = URL.createObjectURL(file); urls.current.add(url); good.push({ id: crypto.randomUUID?.() ?? url, file, url }); }
    }
    setError(msg);
    if (good.length) onChange([...value, ...good]);
  };
  const remove = (u: Upload) => { URL.revokeObjectURL(u.url); urls.current.delete(u.url); setError(''); onChange(value.filter((x) => x !== u)); };

  return (
    <div>
      <p className="font-medium" id={`${id}-label`}>Photographs <span className="font-normal text-charcoal/70">(optional)</span></p>
      <label
        onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={(e) => { e.preventDefault(); setOver(false); add(e.dataTransfer.files); }}
        className={cx('mt-3 flex min-h-36 cursor-pointer flex-col items-center justify-center gap-2 border border-dashed p-6 text-center transition-colors duration-300 has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-bronze', over ? 'border-forest bg-beige' : 'border-charcoal/45 hover:bg-beige/60')}
      >
        <ImagePlus aria-hidden="true" strokeWidth={1.1} className="size-8 text-walnut" />
        <span className="font-medium">Choose images or drop them here</span>
        <span id={`${id}-hint`} className="text-[0.93rem] text-charcoal/70">Up to {MAX} images. JPG, PNG or WebP, {MAX_MB} MB each.</span>
        <input type="file" multiple accept={TYPES.join(',')} aria-labelledby={`${id}-label`} aria-describedby={`${id}-hint`} className="sr-only" onChange={(e) => { add(e.target.files); e.target.value = ''; }} />
      </label>
      <p role="alert" className={cx('text-[0.93rem] font-medium text-[#9a3324]', error && 'mt-2')}>{error}</p>
      {value.length > 0 && (
        <ul className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-5">
          {value.map((u) => (
            <li key={u.id} className="relative aspect-square overflow-hidden bg-beige">
              <img src={u.url} alt={u.file.name} className="h-full w-full object-cover" />
              <button type="button" onClick={() => remove(u)} aria-label={`Remove ${u.file.name}`} className="absolute right-0 top-0 grid size-11 place-items-center bg-ivory text-charcoal hover:bg-forest hover:text-ivory"><X className="size-4" /></button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
