'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import EditorialMedia from '@/components/EditorialMedia';
import { PAST_EVENTS_CONTENT } from '@/src/data/worshipRoom';

export default function PastEventsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const updateScrollButtons = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(maxScroll - el.scrollLeft > 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons);
    return () => window.removeEventListener('resize', updateScrollButtons);
  }, [updateScrollButtons]);

  const scrollTrack = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>('[data-edition-card]');
    const step = firstCard ? firstCard.offsetWidth + 24 : 440;
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header row */}
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#1B100B] sm:text-4xl lg:text-[56px] lg:leading-[1.08]">
            {PAST_EVENTS_CONTENT.heading}
          </h2>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollTrack('prev')}
              disabled={!canScrollPrev}
              aria-label="Scroll past events left"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1B100B]/30 text-[#1B100B] transition-colors hover:border-[#1B100B] hover:bg-[#FBF7F0] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A00]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack('next')}
              disabled={!canScrollNext}
              aria-label="Scroll past events right"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1B100B]/30 text-[#1B100B] transition-colors hover:border-[#1B100B] hover:bg-[#FBF7F0] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A00]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Horizontal scrollable track (5 cards 2021-2025; sized so 3rd card partially overflows to invite scrolling) */}
        <div
          ref={trackRef}
          onScroll={updateScrollButtons}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2"
        >
          {PAST_EVENTS_CONTENT.editions.map((edition) => (
            <article
              key={edition.id}
              data-edition-card
              className="group flex w-[84%] min-w-[290px] shrink-0 snap-start flex-col bg-[#FAF8F5] sm:w-[390px] lg:w-[440px]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <EditorialMedia
                  src={edition.imageSrc}
                  alt={edition.imageAlt}
                  placeholderNote={edition.placeholderNote}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-[#1B100B]">
                    {edition.edition}
                  </h3>
                  <p className="mt-0.5 text-xs font-bold text-[#1B100B] tabular-nums">
                    {edition.year}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#1B100B]/65">
                    {edition.title}
                  </p>
                </div>

                <div className="mt-7">
                  <a
                    href={edition.actionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center justify-center rounded-full border border-[#1B100B]/55 px-6 py-2 text-[11px] font-bold tracking-[0.08em] text-[#1B100B] transition-colors hover:border-[#1B100B] hover:bg-[#1B100B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A00] whitespace-nowrap shrink-0"
                  >
                    {edition.actionLabel}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
