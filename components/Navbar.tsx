'use client';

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
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    href: string
  ) => {
    e.preventDefault();
    smoothScrollToId(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#1B100B]/10 bg-white/95 backdrop-blur-md">
      {/* Mobile two-row header matching design */}
      <div className="mx-auto max-w-7xl px-5 pt-3 pb-2.5 md:hidden">
        <div className="flex items-center justify-between gap-4">
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, '#top')}
            className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A00]"
            aria-label="Worship Room home"
          >
            <BrandLogo variant="dark" />
          </a>

          <a
            href="#join"
            onClick={(e) => handleNavClick(e, '#join')}
            className="brand-gradient inline-flex h-[40px] items-center justify-center rounded-full px-5 text-[13px] font-semibold text-[#1B100B] shadow-sm transition-transform duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A00] whitespace-nowrap shrink-0"
          >
            Join the community
          </a>
        </div>

        <nav
          aria-label="Mobile navigation"
          className="mt-3 flex items-center justify-between gap-3 pt-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="whitespace-nowrap py-1 text-[13.5px] font-medium text-[#1B100B]/85 transition-colors hover:text-[#1B100B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A00]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Desktop single-row header */}
      <div className="mx-auto hidden h-[76px] max-w-7xl items-center justify-between gap-8 px-6 md:flex lg:px-10">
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
            className="flex items-center gap-8"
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
            className="brand-gradient inline-flex h-[44px] w-[187px] items-center justify-center rounded-full text-sm font-semibold text-[#1B100B] shadow-sm transition-transform duration-150 hover:scale-[1.02] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A00] whitespace-nowrap shrink-0"
          >
            Join the community
          </a>
        </div>
      </div>
    </header>
  );
}
