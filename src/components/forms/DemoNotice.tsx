import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { EASE } from '@/components/animations';
import { Button } from '@/components/common';
import { site } from '@/data/site';

/** Shown after a valid demo submission. It must never suggest that anything was sent. */
export function DemoNotice({ rows, onReset }: { rows: [string, string][]; onReset: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { ref.current?.focus({ preventScroll: true }); ref.current?.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, []);
  return (
    <motion.div ref={ref} tabIndex={-1} role="status" className="pane-r bg-forest p-7 text-ivory outline-none sm:p-12" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
      <p className="inline-block bg-ivory px-3 py-1.5 text-[0.9rem] font-medium text-charcoal">Demo only: nothing has been sent</p>
      <h2 className="mt-6 text-h2">Your form is complete.</h2>
      <p className="mt-4 max-w-[52ch] text-lead text-ivory/85">This website is a preview, so enquiries are not being received yet. To reach the team now, call {site.phones[0].display} or email <span className="break-all">{site.email}</span>.</p>
      <dl className="mt-8 border-b border-ivory/25">
        {rows.filter(([, v]) => v).map(([k, v]) => (
          <div key={k} className="grid gap-1 border-t border-ivory/25 py-3.5 sm:grid-cols-[12rem_1fr]"><dt className="text-ivory/75">{k}</dt><dd className="break-words">{v}</dd></div>
        ))}
      </dl>
      <Button tone="light" className="mt-8" onClick={onReset}>Start Again</Button>
    </motion.div>
  );
}
