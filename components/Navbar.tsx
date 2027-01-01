'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    smoothScrollToId(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#1B100B]/10 bg-white/95 backdrop-blur-md">
      {/* Mobile single-row header with hamburger menu */}
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-2 px-4 md:hidden">
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, '#top')}
          className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A00]"
          aria-label="Worship Room home"
        >
          <BrandLogo variant="dark" />
        </a>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#join"
            onClick={(e) => handleNavClick(e, '#join')}
            className="brand-gradient inline-flex h-[40px] items-center justify-center rounded-full px-3.5 text-[12px] font-semibold text-[#1B100B] shadow-sm transition-transform duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A00] whitespace-nowrap shrink-0"
          >
            Join the community
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1B100B]/15 text-[#1B100B] transition-colors hover:bg-[#FBF7F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A00] shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile hamburger drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 top-full border-b border-[#1B100B]/12 bg-white px-5 py-3 shadow-lg md:hidden"
          >
            <div className="flex flex-col divide-y divide-[#1B100B]/8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="flex min-h-[44px] items-center text-[15px] font-medium text-[#1B100B]/85 transition-colors hover:text-[#1B100B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A00]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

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
