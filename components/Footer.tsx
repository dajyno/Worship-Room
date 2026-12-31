'use client';

import { Instagram, Link2, Mail } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import { smoothScrollToId } from '@/components/Navbar';
import { FOOTER_CONTENT, NAV_LINKS, SITE_LINKS } from '@/src/data/worshipRoom';

export default function Footer() {
  return (
    <footer className="bg-[#1B100B] text-[#FBF7F0]">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Left + Middle columns grouped so divider aligns cleanly under the nav column */}
          <div className="md:col-span-6">
            <div className="flex flex-col justify-between gap-10 sm:flex-row sm:items-start">
              <div>
                <a
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault();
                    smoothScrollToId('#top');
                  }}
                  className="inline-flex rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFBD79]"
                >
                  <BrandLogo variant="light" />
                </a>
                <p className="mt-4 text-[14.5px] leading-relaxed text-[#FBF7F0]/75">
                  {FOOTER_CONTENT.tagline}
                </p>
              </div>

              <nav
                aria-label="Footer navigation"
                className="flex flex-col gap-3.5"
              >
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      smoothScrollToId(link.href);
                    }}
                    className="w-fit text-[15px] font-normal text-[#FBF7F0]/80 transition-colors hover:text-[#FFBD79] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFBD79]"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="mt-10 border-t border-white/15 pt-7">
              <p className="text-[12.5px] text-[#FBF7F0]/60">
                {FOOTER_CONTENT.copyright}
              </p>
            </div>
          </div>

          {/* Right: Left-aligned phone number + 3 circular outline icon buttons */}
          <div className="md:col-span-4 md:col-start-9 lg:col-span-3 lg:col-start-10">
            <a
              href={SITE_LINKS.CONTACT_PHONE_HREF}
              className="inline-block text-[15.5px] font-normal tracking-wide text-[#FBF7F0]/85 transition-colors hover:text-[#FFBD79] tabular-nums"
            >
              {SITE_LINKS.CONTACT_PHONE}
            </a>

            <div className="mt-5 flex items-center gap-3">
              <a
                href={`mailto:${SITE_LINKS.CONTACT_EMAIL}`}
                aria-label="Email Worship Room"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-[#FBF7F0]/85 transition-colors hover:border-[#FFBD79] hover:text-[#FFBD79] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBD79]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={SITE_LINKS.INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Worship Room on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-[#FBF7F0]/85 transition-colors hover:border-[#FFBD79] hover:text-[#FFBD79] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBD79]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={SITE_LINKS.SUBSTACK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Worship Room newsletter link"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-[#FBF7F0]/85 transition-colors hover:border-[#FFBD79] hover:text-[#FFBD79] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBD79]"
              >
                <Link2 className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
