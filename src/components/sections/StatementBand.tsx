import { LineReveal, Reveal } from '@/components/animations';

/** A full-width yellow pause between the darker sections. */
export function StatementBand({ lines, text }: { lines: string[]; text: string }) {
  return (
    <section className="on-light bg-yellow section-y">
      <div className="shell grid items-center gap-8 lg:grid-cols-12">
        <h2 className="text-h1 lg:col-span-8"><LineReveal lines={lines} /></h2>
        <Reveal delay={0.2} className="lg:col-span-4"><p className="max-w-[38ch] text-lead font-medium">{text}</p></Reveal>
      </div>
    </section>
  );
}
