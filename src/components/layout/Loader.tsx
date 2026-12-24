import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { EASE } from '@/components/animations';
import { Logo } from '@/components/common';
import { usePrefersReducedMotion } from '@/hooks';

const KEY = 'tg-intro-seen';
export const introSeen = () => { try { return sessionStorage.getItem(KEY) === '1'; } catch { return true; } };

/** Logo reveal, then two panes slide apart like glazed doors. Plays once per visit, about 1.9 seconds. */
export function Loader() {
  const reduced = usePrefersReducedMotion();
  const [phase, setPhase] = useState<'logo' | 'open' | 'done'>(() => (introSeen() || reduced ? 'done' : 'logo'));

  useEffect(() => {
    if (phase === 'done') return;
    try { sessionStorage.setItem(KEY, '1'); } catch { /* private mode */ }
    const t = setTimeout(() => setPhase(phase === 'logo' ? 'open' : 'done'), phase === 'logo' ? 1050 : 900);
    return () => clearTimeout(t);
  }, [phase]);

  if (phase === 'done') return null;
  const open = phase === 'open';
  return (
    <div className="fixed inset-0 z-[100] overflow-hidden" aria-hidden="true">
      {(['-101%', '101%'] as const).map((x, i) => (
        <motion.div key={x} className="absolute inset-y-0 w-[50.1%] bg-forest" style={i ? { right: 0 } : { left: 0 }} animate={{ x: open ? x : 0 }} transition={{ duration: 0.88, ease: [0.7, 0, 0.18, 1] }} />
      ))}
      <motion.div className="absolute inset-0 grid place-items-center text-ivory" animate={{ opacity: open ? 0 : 1 }} transition={{ duration: 0.25 }}>
        <motion.div initial={{ clipPath: 'inset(0 50% 0 50%)' }} animate={{ clipPath: 'inset(0 0% 0 0%)' }} transition={{ duration: 0.85, ease: EASE, delay: 0.1 }}>
          <Logo variant="full" className="h-44 w-auto sm:h-52" />
        </motion.div>
      </motion.div>
    </div>
  );
}
