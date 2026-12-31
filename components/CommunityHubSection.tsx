'use client';

import { Fragment } from 'react';
import { ArrowRight } from 'lucide-react';
import EditorialMedia from '@/components/EditorialMedia';
import { smoothScrollToId } from '@/components/Navbar';
import { COMMUNITY_HUB_CONTENT, MEDIA_ASSETS } from '@/src/data/worshipRoom';

export default function CommunityHubSection() {
  return (
    <section
      id="join"
      className="scroll-mt-20 bg-[#FBF7F0] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#1B100B] sm:text-4xl lg:text-[56px] lg:leading-[1.08]">
            {COMMUNITY_HUB_CONTENT.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#1B100B]/75 lg:whitespace-nowrap">
            {COMMUNITY_HUB_CONTENT.subcopy}
          </p>
        </div>

        {/* Backdrop photo with compact stacked white cards leaving breathing room above and below */}
        <div className="relative mt-12">
          <div className="aspect-[4/3] w-full overflow-hidden border border-[#1B100B]/10 lg:aspect-auto lg:h-[580px] lg:w-[85%]">
            <EditorialMedia
              src={MEDIA_ASSETS.COMMUNITY_BACKDROP_IMAGE_URL}
              alt={MEDIA_ASSETS.COMMUNITY_BACKDROP_IMAGE_ALT}
              placeholderNote="Photo placeholder · Worship Room community"
              className="h-full w-full"
            />
          </div>

          <div className="relative z-10 mt-6 space-y-3.5 lg:absolute lg:top-1/2 lg:right-0 lg:mt-0 lg:w-[42%] lg:max-w-[440px] lg:-translate-y-1/2">
            {COMMUNITY_HUB_CONTENT.cards.map((card) => (
              <div
                key={card.id}
                className="border border-[#1B100B]/8 bg-white px-6 py-6 shadow-sm transition-shadow hover:shadow-md sm:px-7"
              >
                <h3 className="font-display text-xl font-bold leading-snug tracking-tight text-[#1B100B]">
                  {card.title}
                </h3>
                <p className="mt-1 text-sm leading-snug text-[#1B100B]/70">
                  {card.descriptionLines
                    ? card.descriptionLines.map((line, index) => (
                        <Fragment key={line}>
                          {line}
                          {index < card.descriptionLines!.length - 1 && (
                            <>
                              <br className="hidden sm:inline" />{' '}
                            </>
                          )}
                        </Fragment>
                      ))
                    : card.description}
                </p>

                <div className="mt-3">
                  {card.isExternal ? (
                    <a
                      href={card.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 py-0.5 text-[11px] font-bold tracking-[0.08em] text-[#FF8A00] transition-colors hover:text-[#1B100B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A00]"
                    >
                      <span>{card.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => smoothScrollToId(card.href)}
                      className="inline-flex items-center gap-2 py-0.5 text-[11px] font-bold tracking-[0.08em] text-[#FF8A00] transition-colors hover:text-[#1B100B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A00]"
                    >
                      <span>{card.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
