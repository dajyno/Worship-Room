import { Fragment } from 'react';
import EditorialMedia from '@/components/EditorialMedia';
import { TOUR_2027_CONTENT } from '@/src/data/worshipRoom';

export default function TourSection() {
  return (
    <section
      id="events"
      className="scroll-mt-20 bg-white pt-14 pb-10 sm:py-16 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#1B100B] sm:text-4xl lg:text-[64px] lg:leading-[1.06]">
            {TOUR_2027_CONTENT.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#1B100B]/75 sm:text-lg">
            {TOUR_2027_CONTENT.subcopyLines.map((line, index) => (
              <Fragment key={line}>
                {line}
                {index < TOUR_2027_CONTENT.subcopyLines.length - 1 && (
                  <>
                    <br className="hidden md:inline" />{' '}
                  </>
                )}
              </Fragment>
            ))}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {TOUR_2027_CONTENT.cities.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#1B100B]/10">
                <EditorialMedia
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  placeholderNote={item.placeholderNote}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-5">
                <p className="text-xs font-semibold text-[#E55A00]">
                  {item.month}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#1B100B]">
                  {item.city}
                </h3>
                <p className="mt-0.5 text-sm leading-relaxed text-[#1B100B]/75 sm:text-base">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
