import { AnimatePresence, motion } from 'framer-motion';
import { Suspense, useEffect } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { EASE, ScrollTrigger } from '@/components/animations';
import { Footer } from './Footer';
import { Header } from './Header';
import { Loader } from './Loader';

export function Layout() {
  const { pathname } = useLocation();
  const outlet = useOutlet();

  // Lazy sections and images change the page height, so keep scroll positions in step.
  useEffect(() => {
    let t = 0;
    const ro = new ResizeObserver(() => { clearTimeout(t); t = window.setTimeout(() => ScrollTrigger.refresh(), 180); });
    ro.observe(document.body);
    return () => { ro.disconnect(); clearTimeout(t); };
  }, []);
  useEffect(() => { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; }, []);

  return (
    <>
      <a href="#main" className="fixed left-4 top-4 z-[80] -translate-y-24 bg-ivory px-5 py-3 font-medium text-charcoal focus:translate-y-0">Skip to content</a>
      <Loader />
      <Header />
      <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
        <motion.div key={pathname} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0, transitionEnd: { transform: 'none' } }} exit={{ opacity: 0, transition: { duration: 0.22 } }} transition={{ duration: 0.55, ease: EASE }}>
          <Suspense fallback={<div className="min-h-screen bg-beige" />}>
            <main id="main" tabIndex={-1} className="outline-none">{outlet}</main>
            <Footer />
          </Suspense>
        </motion.div>
      </AnimatePresence>
    </>
  );
}
