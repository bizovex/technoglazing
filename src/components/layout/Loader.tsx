import { useEffect, useState } from 'react';
import { Logo } from '@/components/common';
import { usePrefersReducedMotion } from '@/hooks';

const KEY = 'tg-intro-seen';
export const introSeen = () => { try { return sessionStorage.getItem(KEY) === '1'; } catch { return true; } };

/**
 * Logo reveal and a yellow line, then two panes slide apart like glazed doors.
 * Plays once per visit (about 2 seconds) and never waits for assets. CSS only, so it cannot stall.
 */
export function Loader() {
  const reduced = usePrefersReducedMotion();
  const [show, setShow] = useState(() => !introSeen() && !reduced);

  useEffect(() => {
    if (!show) return;
    try { sessionStorage.setItem(KEY, '1'); } catch { /* private mode */ }
    const t = setTimeout(() => setShow(false), 2100);
    return () => clearTimeout(t);
  }, [show]);

  if (!show) return null;
  return (
    <div data-loader className="pointer-events-none fixed inset-0 z-[100] overflow-hidden" aria-hidden="true">
      <div className="absolute inset-y-0 left-0 w-[50.1%] bg-navy animate-[loaderLeft_.8s_1.25s_cubic-bezier(.7,0,.18,1)_forwards]" />
      <div className="absolute inset-y-0 right-0 w-[50.1%] bg-navy animate-[loaderRight_.8s_1.25s_cubic-bezier(.7,0,.18,1)_forwards]" />
      <div className="absolute inset-0 grid place-content-center justify-items-center gap-8 text-white animate-[loaderFade_.25s_1.2s_forwards]">
        <Logo variant="full" className="h-44 w-auto animate-[loaderLogo_.9s_.1s_cubic-bezier(.22,.8,.2,1)_both] sm:h-52" />
        <span className="block h-0.5 w-48 origin-left bg-yellow animate-[loaderLine_1.15s_cubic-bezier(.6,0,.2,1)_both]" />
      </div>
    </div>
  );
}
