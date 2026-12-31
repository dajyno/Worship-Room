import { Fragment } from 'react';
import EditorialMedia from '@/components/EditorialMedia';
import { ABOUT_VISION_CONTENT, MEDIA_ASSETS } from '@/src/data/worshipRoom';

export default function AboutVisionSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 overflow-x-clip bg-[#FBF7F0] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Top 50/50 split layout */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#1B100B]/10 lg:aspect-auto lg:h-full lg:min-h-[520px]">
              <EditorialMedia
                src={MEDIA_ASSETS.ABOUT_OUTREACH_IMAGE_URL}
                alt={MEDIA_ASSETS.ABOUT_OUTREACH_IMAGE_ALT}
                placeholderNote="Photo placeholder · Outreach & community"
                className="h-full w-full"
                imgClassName="object-top"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <h2 className="font-display text-3xl font-bold leading-[1.06] tracking-[-0.035em] text-[#1B100B] sm:text-4xl lg:text-[50px] xl:text-[64px]">
              <span className="block xl:whitespace-nowrap">
                {ABOUT_VISION_CONTENT.headingLine1}
              </span>
              <span className="block">{ABOUT_VISION_CONTENT.headingLine2}</span>
            </h2>

            <div className="mt-6 space-y-4 text-base leading-[1.6] text-[#1B100B]/80 sm:text-[17px]">
              {ABOUT_VISION_CONTENT.paragraphLines.map((lines, pIdx) => (
                <p key={pIdx}>
                  {lines.map((line, lIdx) => (
                    <Fragment key={line}>
                      {line}
                      {lIdx < lines.length - 1 && (
                        <>
                          <br className="hidden lg:inline" />{' '}
                        </>
                      )}
                    </Fragment>
                  ))}
                </p>
              ))}
            </div>

            <blockquote className="mt-7">
              <p className="font-display text-xl font-medium leading-snug text-[#1B100B] sm:text-2xl">
                &ldquo;{ABOUT_VISION_CONTENT.quote}&rdquo;
              </p>
            </blockquote>

            <div className="mt-8 flex items-center gap-4">
              <div
                aria-hidden="true"
                className="brand-gradient flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold tracking-tight text-[#1B100B]"
              >
                {ABOUT_VISION_CONTENT.founder.initials}
              </div>
              <div>
                <p className="font-display text-base font-bold text-[#1B100B]">
                  {ABOUT_VISION_CONTENT.founder.name}
                </p>
                <p className="text-sm text-[#1B100B]/70">
                  {ABOUT_VISION_CONTENT.founder.role}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom split layout: Our vision */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-[#1B100B]/10 pt-16 lg:mt-24 lg:grid-cols-2 lg:gap-12 lg:pt-20">
          <div>
            <h3 className="font-display text-2xl font-bold tracking-tight text-[#1B100B] sm:text-3xl">
              {ABOUT_VISION_CONTENT.visionHeading}
            </h3>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#1B100B]/80">
              {ABOUT_VISION_CONTENT.visionIntro}
            </p>
          </div>

          <div>
            <ul className="divide-y divide-[#1B100B]/12 border-y border-[#1B100B]/12">
              {ABOUT_VISION_CONTENT.visionItems.map((item) => (
                <li
                  key={item.number}
                  className="py-5 sm:py-6"
                >
                  <span className="text-base font-medium leading-relaxed text-[#1B100B] sm:text-lg">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
