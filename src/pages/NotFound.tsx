import { ButtonLink, PageHero } from '@/components/common';
import { usePageTitle } from '@/hooks';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <PageHero eyebrow="Error 404" title={['This room', 'doesn’t exist.']} image="hallway" tall text="The page may have moved, or the address may be mistyped.">
      <div className="mt-8 flex flex-col gap-3 min-[480px]:flex-row"><ButtonLink to="/">Back to Home</ButtonLink><ButtonLink to="/services" tone="ghost" arrow={false}>Browse Services</ButtonLink></div>
    </PageHero>
  );
}
