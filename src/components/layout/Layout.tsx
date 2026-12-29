import { AnimatePresence, LazyMotion, m, MotionConfig } from 'framer-motion';
import { Suspense, useEffect, useState } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { EASE, ScrollTrigger } from '@/components/animations';
import { Cursor } from '@/components/common/Cursor';
import { Footer } from './Footer';
import { Header } from './Header';
import { Loader } from './Loader';

const features = () => import('@/components/animations/motionFeatures').then((r) => r.default);

export function Layout() {
  const { pathname } = useLocation();
  const outlet = useOutlet();
  const [first] = useState(pathname);
  const [moved, setMoved] = useState(false);
  useEffect(() => { if (pathname !== first) setMoved(true); }, [pathname, first]);

  // Lazy sections and images change the page height, so keep scroll positions in step.
  useEffect(() => {
    let t = 0;
    const ro = new ResizeObserver(() => { clearTimeout(t); t = window.setTimeout(() => ScrollTrigger.refresh(), 180); });
    ro.observe(document.body);
    return () => { ro.disconnect(); clearTimeout(t); };
  }, []);
  useEffect(() => { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; }, []);

  return (
    <LazyMotion features={features} strict>
      <MotionConfig reducedMotion="user">
        <a href="#main" className="fixed left-4 top-4 z-[95] -translate-y-24 bg-yellow px-5 py-3 font-semibold text-ink focus:translate-y-0">Skip to content</a>
        <Loader />
        <Cursor />
        <Header />
        <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
          <m.div key={pathname} exit={{ opacity: 0, transition: { duration: 0.25 } }}>
            {/* Yellow and navy panes lift away to uncover each new page. */}
            {(moved || pathname !== first) && ['bg-yellow', 'bg-navy'].map((c, i) => (
              <m.div key={c} aria-hidden="true" className={`pointer-events-none fixed inset-0 origin-top ${c}`} style={{ zIndex: 45 - i }} initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: 0.7, ease: EASE, delay: i ? 0 : 0.12 }} />
            ))}
            <Suspense fallback={<div className="min-h-screen" />}>
              <main id="main" tabIndex={-1} className="outline-none">{outlet}</main>
              <Footer />
            </Suspense>
          </m.div>
        </AnimatePresence>
      </MotionConfig>
    </LazyMotion>
  );
}
