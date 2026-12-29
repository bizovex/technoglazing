import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ButtonLink, Logo } from '@/components/common';
import { ServicesMenu } from '@/components/navigation/ServicesMenu';
import { primaryNav } from '@/data/navigation';
import { useDialog, useMediaQuery, useScrolled } from '@/hooks';
import { cx } from '@/utils';

const MobileMenu = lazy(() => import('@/components/navigation/MobileMenu').then((r) => ({ default: r.MobileMenu })));

export function Header() {
  const { pathname } = useLocation();
  const [menu, setMenu] = useState(false);
  const [used, setUsed] = useState(false);
  const [mega, setMega] = useState(false);
  const scrolled = useScrolled(60, pathname === '/' ? '[data-walkthrough]' : undefined);
  const desktop = useMediaQuery('(min-width: 1024px)');
  const close = useCallback(() => setMenu(false), []);
  useDialog(menu, close);
  useEffect(close, [pathname, desktop, close]);

  const solid = !menu && (scrolled || mega);

  return (
    <>
      <header className={cx('on-dark fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500', solid ? 'bg-ink shadow-[0_1px_0_rgb(255_255_255/.12)]' : 'bg-transparent')}>
        <div className={cx('shell flex items-center justify-between gap-6 transition-[padding] duration-500 ease-pane', solid ? 'py-2.5' : 'py-4 lg:py-6')}>
          <Link to="/" className="flex items-center gap-3.5" aria-label="Techno Glazing Ltd, home">
            <Logo className={cx('w-auto transition-[height] duration-500 ease-pane', solid ? 'h-11' : 'h-12 lg:h-14')} />
            <span aria-hidden="true" className="hidden font-display text-[1.15rem] font-bold leading-[1.05] min-[360px]:block lg:hidden xl:block">Techno<br />Glazing Ltd</span>
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-8 text-[0.97rem] font-medium lg:flex xl:gap-10">
            <ServicesMenu onOpenChange={setMega} />
            {primaryNav.map((n) => <NavLink key={n.to} to={n.to} className="link-line aria-[current=page]:text-yellow">{n.label}</NavLink>)}
            <ButtonLink to="/quote" arrow={false} className="min-h-12! px-6!">Request a Quote</ButtonLink>
          </nav>
          <button type="button" className="relative -mr-2 grid size-12 place-items-center lg:hidden" aria-expanded={menu} aria-controls="mobile-menu" aria-label={menu ? 'Close menu' : 'Open menu'} onClick={() => { setUsed(true); setMenu((v) => !v); }}>
            <span className={cx('absolute h-0.5 w-7 bg-current transition-transform duration-500 ease-pane', menu ? 'rotate-45' : '-translate-y-1')} />
            <span className={cx('absolute h-0.5 w-7 bg-current transition-transform duration-500 ease-pane', menu ? '-rotate-45' : 'translate-y-1')} />
          </button>
        </div>
      </header>
      {used && <Suspense fallback={null}><MobileMenu open={menu} /></Suspense>}
    </>
  );
}
