import { lazy, Suspense } from 'react';
import { AboutIntro } from '@/components/sections/AboutIntro';
import { Hero } from '@/components/sections/Hero';
import { usePageTitle } from '@/hooks';

const HomeBelowFold = lazy(() => import('@/components/sections/HomeBelowFold'));

export default function Home() {
  usePageTitle();
  return (
    <>
      <Hero />
      <AboutIntro />
      <Suspense fallback={<div className="min-h-[200vh] bg-navy" />}><HomeBelowFold /></Suspense>
    </>
  );
}
