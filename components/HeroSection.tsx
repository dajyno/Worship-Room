'use client';

import { Fragment } from 'react';
import EditorialMedia from '@/components/EditorialMedia';
import { smoothScrollToId } from '@/components/Navbar';
import { HERO_CONTENT, MEDIA_ASSETS, SITE_LINKS } from '@/src/data/worshipRoom';

export default function HeroSection() {
  return (
    <section id="top" className="bg-white">
      {/* Hero Photography & Editorial Overlay (16:9 min-height on desktop so full 1920x1080 image is visible) */}
      <div className="relative overflow-hidden bg-[#1B100B] text-white lg:flex lg:min-h-[56.25vw] lg:flex-col lg:justify-end">
        <div className="absolute inset-0">
          <EditorialMedia
            src={MEDIA_ASSETS.HERO_IMAGE_URL}
            alt={MEDIA_ASSETS.HERO_IMAGE_ALT}
            className="h-full w-full"
            imgClassName="object-cover object-[78%_center] lg:object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#120A07]/45 via-transparent to-transparent"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-44 pb-8 sm:pt-48 lg:px-10 lg:pt-[292px] lg:pb-8">
          {/* Split 88px Desktop Headline */}
          <h1 className="max-w-5xl font-display text-5xl font-bold leading-[0.98] tracking-[-0.03em] text-white sm:text-7xl lg:text-[88px]">
            <span className="block">{HERO_CONTENT.headlineLead}</span>
            <span className="brand-gradient-text inline-block">
              {HERO_CONTENT.headlineAccent}
            </span>
          </h1>

          {/* Subcopy + CTAs on left, Hebrews glass card on bottom-right */}
          <div className="mt-5 grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-base leading-[1.6] text-[#FBF7F0]/90 sm:text-[19px]">
                {HERO_CONTENT.subcopyLines.map((line, index) => (
                  <Fragment key={line}>
                    {line}
                    {index < HERO_CONTENT.subcopyLines.length - 1 && (
                      <>
                        <br className="hidden sm:inline" />{' '}
                      </>
                    )}
                  </Fragment>
                ))}
              </p>
              <div className="mt-7 flex flex-nowrap items-center gap-3 sm:mt-8 sm:flex-wrap sm:gap-4">
                <a
                  href={SITE_LINKS.YOUTUBE_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-full bg-[#FFBD79] px-4 py-3 text-[13px] font-semibold text-[#1B100B] transition-colors hover:bg-[#ffca94] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFBD79] whitespace-nowrap sm:flex-none sm:px-7 sm:text-sm"
                >
                  {HERO_CONTENT.primaryCta}
                </a>
                <button
                  type="button"
                  onClick={() => smoothScrollToId('#partner')}
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-full border border-white/45 px-4 py-3 text-[13px] font-semibold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white whitespace-nowrap sm:flex-none sm:px-7 sm:text-sm"
                >
                  {HERO_CONTENT.secondaryCta}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <div className="w-full max-w-md rounded-xl border border-white/12 bg-[#251522]/86 px-4 py-4 backdrop-blur-md sm:w-fit sm:p-6">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-[#FFBD79]">
                  {HERO_CONTENT.scriptureRef}
                </p>
                <p className="mt-2.5 text-[clamp(10.5px,3.1vw,13.5px)] leading-[1.55] text-[#FBF7F0]/90 sm:hidden">
                  {HERO_CONTENT.mobileScriptureLines.map((line) => (
                    <span key={line} className="block whitespace-nowrap">
                      {line}
                    </span>
                  ))}
                </p>
                <p className="mt-2.5 hidden text-[13.5px] leading-[1.55] text-[#FBF7F0]/90 sm:block">
                  {HERO_CONTENT.scriptureLines.map((line) => (
                    <span key={line} className="block whitespace-nowrap">
                      {line}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </div>

          {/* Subtle bottom divider line tightly positioned below content */}
          <div className="mt-8 flex items-center">
            <div className="h-[2px] w-10 bg-[#FF9A00]" aria-hidden="true" />
            <div className="h-[1px] flex-1 bg-white/20" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Left-aligned 3-column metrics strip on white background */}
      <div className="border-b border-[#1B100B]/10 bg-white py-8 lg:py-10">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-[#1B100B]/12 px-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-10">
          {HERO_CONTENT.metrics.map((metric) => (
            <div
              key={metric.value}
              className="py-4 text-left md:px-8 md:py-2 first:md:pl-0 last:md:pr-0"
            >
              <p className="font-display text-2xl font-bold tracking-tight text-[#1B100B] tabular-nums sm:text-3xl">
                {metric.value}
              </p>
              <p className="mt-1 text-sm text-[#1B100B]/65">
                {metric.caption}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
