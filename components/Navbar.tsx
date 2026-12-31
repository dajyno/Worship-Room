'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import { NAV_LINKS } from '@/src/data/worshipRoom';

export function smoothScrollToId(href: string) {
  if (href === '#top') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const id = href.replace(/^#/, '');
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    smoothScrollToId(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#1B100B]/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:h-[76px] lg:px-10">
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, '#top')}
          className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A00]"
          aria-label="Worship Room home"
        >
          <BrandLogo variant="dark" />
        </a>

        <div className="flex items-center gap-8 shrink-0">
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="whitespace-nowrap shrink-0 text-sm font-medium text-[#1B100B]/80 underline-offset-4 transition-colors hover:text-[#1B100B] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A00]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#join"
            onClick={(e) => handleNavClick(e, '#join')}
            className="brand-gradient hidden h-[44px] w-[187px] items-center justify-center rounded-full text-sm font-semibold text-[#1B100B] shadow-sm transition-transform duration-150 hover:scale-[1.02] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A00] whitespace-nowrap shrink-0 md:inline-flex"
          >
            Join the community
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#1B100B]/15 text-[#1B100B] transition-colors hover:bg-[#FBF7F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A00] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#1B100B]/10 bg-white px-6 pb-6 pt-4 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#1B100B] transition-colors hover:bg-[#FBF7F0]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 pt-3 border-t border-[#1B100B]/10">
            <a
              href="#join"
              onClick={(e) => handleNavClick(e, '#join')}
              className="brand-gradient flex h-11 w-full items-center justify-center rounded-full text-sm font-semibold text-[#1B100B] shadow-sm"
            >
              Join the community
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
