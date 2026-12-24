import { LOGO_FULL_VIEWBOX, LOGO_MARK_PATH, LOGO_MARK_VIEWBOX, LOGO_WORD_PATH } from '@/assets/logoPaths';

/** The supplied company logo, drawn in the current text colour. */
export function Logo({ variant = 'mark', className }: { variant?: 'mark' | 'full'; className?: string }) {
  const full = variant === 'full';
  return (
    <svg viewBox={full ? LOGO_FULL_VIEWBOX : LOGO_MARK_VIEWBOX} className={className} fill="currentColor" role="img" aria-label="Techno Glazing Ltd">
      <path d={LOGO_MARK_PATH} fillRule="evenodd" />
      {full && <path d={LOGO_WORD_PATH} fillRule="evenodd" />}
    </svg>
  );
}
