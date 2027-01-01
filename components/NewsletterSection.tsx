import {
  MEDIA_ASSETS,
  NEWSLETTER_CONTENT,
  SITE_LINKS,
} from '@/src/data/worshipRoom';

export default function NewsletterSection() {
  return (
    <section className="relative overflow-hidden border-y border-[#1B100B]/10 bg-white py-12 sm:py-16 lg:py-28">
      {/* User-supplied envelope pattern background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={MEDIA_ASSETS.NEWSLETTER_BG_IMAGE_URL}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-75 brightness-[1.03] contrast-[1.12]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#6E5C4F]">
              {NEWSLETTER_CONTENT.eyebrow}
            </p>
            <h2 className="mt-2.5 font-display text-4xl font-bold tracking-[-0.03em] text-[#1B100B] sm:text-5xl lg:text-[54px] lg:leading-[1.06]">
              {NEWSLETTER_CONTENT.heading}
            </h2>
          </div>

          <div className="lg:col-span-6">
            <p className="text-[15.5px] leading-[1.65] text-[#1B100B]/85 sm:text-base">
              {NEWSLETTER_CONTENT.bodyLines.map((line, index) => (
                <span key={index} className="lg:block">
                  {line}
                  {index < NEWSLETTER_CONTENT.bodyLines.length - 1 ? ' ' : ''}
                </span>
              ))}
            </p>

            <div className="mt-6 flex flex-nowrap items-center gap-2 sm:gap-3">
              <a
                href={SITE_LINKS.FIRST_LETTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="brand-gradient inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full px-3 py-2.5 text-[11.5px] font-semibold text-[#1B100B] shadow-sm transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A00] whitespace-nowrap sm:flex-none sm:px-6 sm:text-[13.5px]"
              >
                {NEWSLETTER_CONTENT.primaryCta}
              </a>

              <a
                href={SITE_LINKS.SUBSTACK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full border border-[#FF9A00] bg-[#FFF8EE]/90 px-3 py-2.5 text-[11.5px] font-semibold text-[#1B100B] transition-colors hover:bg-[#FFF0D8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A00] whitespace-nowrap sm:flex-none sm:px-6 sm:text-[13.5px]"
              >
                {NEWSLETTER_CONTENT.secondaryCta}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
