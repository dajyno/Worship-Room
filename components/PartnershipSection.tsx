'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, Copy, Send } from 'lucide-react';
import EditorialMedia from '@/components/EditorialMedia';
import {
  MEDIA_ASSETS,
  PARTNERSHIP_CONTENT,
  SITE_LINKS,
  type TourCityName,
} from '@/src/data/worshipRoom';

type PartnerTabId = 'give' | 'partner' | 'sponsor';
type CopyFieldKey = 'accountName' | 'accountNumber';

export default function PartnershipSection() {
  const [activeTab, setActiveTab] = useState<PartnerTabId>('give');
  const [selectedCity, setSelectedCity] = useState<TourCityName>(
    PARTNERSHIP_CONTENT.sponsorGathering.defaultCity
  );
  const [copiedField, setCopiedField] = useState<CopyFieldKey | null>(null);
  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async (field: CopyFieldKey, value: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedField(field);
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
      copyTimeoutRef.current = setTimeout(() => {
        setCopiedField(null);
      }, 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const bankRows: {
    key: 'accountName' | 'accountNumber' | 'bankName';
    copyKey?: CopyFieldKey;
    label: string;
    value: string;
    mono?: boolean;
  }[] = [
    {
      key: 'accountName',
      copyKey: 'accountName',
      label: 'Account name',
      value: PARTNERSHIP_CONTENT.giveOnce.bankDetails.accountName,
    },
    {
      key: 'accountNumber',
      copyKey: 'accountNumber',
      label: 'Account number',
      value: PARTNERSHIP_CONTENT.giveOnce.bankDetails.accountNumber,
      mono: true,
    },
    {
      key: 'bankName',
      label: 'Bank',
      value: PARTNERSHIP_CONTENT.giveOnce.bankDetails.bankName,
    },
  ];

  const sponsorMailtoHref = `mailto:${SITE_LINKS.CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Sponsoring Worship Room 2027 - ${selectedCity}`
  )}`;

  return (
    <section
      id="partner"
      className="scroll-mt-20 bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Static Left Column */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#1B100B] sm:text-5xl lg:text-[54px]">
              <span className="block">{PARTNERSHIP_CONTENT.headingLine1}</span>
              <span className="block">{PARTNERSHIP_CONTENT.headingLine2}</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#1B100B]/75">
              {PARTNERSHIP_CONTENT.subcopyLines.map((line, idx) => (
                <Fragment key={line}>
                  {line}
                  {idx < PARTNERSHIP_CONTENT.subcopyLines.length - 1 && (
                    <>
                      <br className="hidden sm:inline" />{' '}
                    </>
                  )}
                </Fragment>
              ))}
            </p>

            <div className="mt-8 aspect-[4/3] w-full overflow-hidden border border-[#1B100B]/10">
              <EditorialMedia
                src={MEDIA_ASSETS.PARTNER_CROWD_IMAGE_URL}
                alt={MEDIA_ASSETS.PARTNER_CROWD_IMAGE_ALT}
                placeholderNote="Photo placeholder · Worship Room gathering"
                className="h-full w-full"
              />
            </div>
          </div>

          {/* Interactive Right Column */}
          <div className="lg:col-span-7">
            {/* 3 Selectable Tab Cards */}
            <div
              role="tablist"
              aria-label="Partnership options"
              className="grid grid-cols-3 gap-2 sm:gap-3"
            >
              {PARTNERSHIP_CONTENT.tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`partner-tab-${tab.id}`}
                    aria-selected={isActive}
                    aria-controls={`partner-panel-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex min-h-[82px] flex-col items-start justify-between rounded-2xl border p-3 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A00] sm:p-4 ${
                      isActive
                        ? 'border-[#1B100B] bg-[#1B100B] text-white shadow-sm'
                        : 'border-[#E6DACB] bg-white text-[#1B100B] hover:border-[#FF9A00]'
                    }`}
                  >
                    <span className="font-display text-lg font-bold tabular-nums text-[#FF9A00] sm:text-xl">
                      {tab.step}
                    </span>
                    <span className="mt-1.5 font-display text-[11.5px] font-semibold leading-snug sm:text-sm">
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Animated Tab Content Panel (#FBF7F0 background) */}
            <div className="mt-5 rounded-2xl border border-[#E7DCCE] bg-[#FBF7F0] p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {activeTab === 'give' && (
                  <motion.div
                    key="give"
                    role="tabpanel"
                    id="partner-panel-give"
                    aria-labelledby="partner-tab-give"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#1B100B]">
                      {PARTNERSHIP_CONTENT.giveOnce.heading}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#1B100B]/75 sm:text-base">
                      {PARTNERSHIP_CONTENT.giveOnce.subcopyLines.map((line, idx) => (
                        <Fragment key={line}>
                          {line}
                          {idx <
                            PARTNERSHIP_CONTENT.giveOnce.subcopyLines.length - 1 && (
                            <>
                              <br className="hidden sm:inline" />{' '}
                            </>
                          )}
                        </Fragment>
                      ))}
                    </p>

                    <div className="mt-6 rounded-2xl border border-dashed border-[#1B100B]/45 bg-[#FBF7F0] p-5 sm:p-6">
                      <dl className="divide-y divide-[#1B100B]/10">
                        {bankRows.map((row) => {
                          const isCopied =
                            row.copyKey !== undefined && copiedField === row.copyKey;
                          return (
                            <div
                              key={row.key}
                              className="flex flex-nowrap items-center justify-between gap-3 py-3.5 first:pt-0 last:pb-0"
                            >
                              <div className="min-w-0 flex-1">
                                <dt className="text-xs font-medium text-[#1B100B]/60">
                                  {row.label}
                                </dt>
                                <dd
                                  className={`mt-0.5 font-display text-base font-bold leading-snug text-[#1B100B] sm:text-lg ${
                                    row.mono ? 'tabular-nums tracking-wide' : ''
                                  }`}
                                >
                                  {row.key === 'accountName' ? (
                                    <>
                                      <span className="block sm:inline">
                                        The Worship room
                                      </span>{' '}
                                      <span className="block sm:inline">
                                        Ministry
                                      </span>
                                    </>
                                  ) : (
                                    row.value
                                  )}
                                </dd>
                              </div>

                              {row.copyKey && (
                                <button
                                  type="button"
                                  onClick={() => handleCopy(row.copyKey!, row.value)}
                                  aria-label={`Copy ${row.label}`}
                                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A00] whitespace-nowrap shrink-0 ${
                                    isCopied
                                      ? 'border-[#1B100B] bg-[#1B100B] text-white'
                                      : 'border-[#1B100B]/45 bg-transparent text-[#1B100B] hover:border-[#1B100B] hover:bg-white'
                                  }`}
                                >
                                  {isCopied ? (
                                    <>
                                      <Check className="h-3.5 w-3.5 text-[#FF9A00]" aria-hidden="true" />
                                      <span>Copied</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                      <span>Copy</span>
                                    </>
                                  )}
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </dl>
                    </div>

                    <p className="mt-5 text-xs leading-relaxed text-[#1B100B]/65 sm:text-sm">
                      {PARTNERSHIP_CONTENT.giveOnce.bankDetails.thankYouNote}
                    </p>
                  </motion.div>
                )}

                {activeTab === 'partner' && (
                  <motion.div
                    key="partner"
                    role="tabpanel"
                    id="partner-panel-partner"
                    aria-labelledby="partner-tab-partner"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#1B100B]">
                      {PARTNERSHIP_CONTENT.partnerLongTerm.heading}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#1B100B]/75 sm:text-base">
                      {PARTNERSHIP_CONTENT.partnerLongTerm.subcopyLines.map(
                        (line, idx) => (
                          <Fragment key={line}>
                            {line}
                            {idx <
                              PARTNERSHIP_CONTENT.partnerLongTerm.subcopyLines
                                .length -
                                1 && (
                              <>
                                <br className="hidden sm:inline" />{' '}
                              </>
                            )}
                          </Fragment>
                        )
                      )}
                    </p>

                    <div className="mt-7 flex flex-col items-start gap-2.5">
                      <a
                        href={SITE_LINKS.PARTNERSHIP_FORM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#1B100B] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#322018] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A00] whitespace-nowrap shrink-0"
                      >
                        {PARTNERSHIP_CONTENT.partnerLongTerm.ctaLabel}
                      </a>
                      <span className="text-xs text-[#1B100B]/60">
                        {PARTNERSHIP_CONTENT.partnerLongTerm.ctaCaption}
                      </span>
                    </div>

                    <div className="mt-7 border-t border-[#1B100B]/12 pt-6">
                      <h4 className="font-display text-base font-bold text-[#1B100B]">
                        {PARTNERSHIP_CONTENT.partnerLongTerm.nextHeading}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#1B100B]/75">
                        {PARTNERSHIP_CONTENT.partnerLongTerm.nextCopyLines.map(
                          (line, idx) => (
                            <Fragment key={line}>
                              {line}
                              {idx <
                                PARTNERSHIP_CONTENT.partnerLongTerm.nextCopyLines
                                  .length -
                                  1 && (
                                <>
                                  <br className="hidden sm:inline" />{' '}
                                </>
                              )}
                            </Fragment>
                          )
                        )}
                      </p>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'sponsor' && (
                  <motion.div
                    key="sponsor"
                    role="tabpanel"
                    id="partner-panel-sponsor"
                    aria-labelledby="partner-tab-sponsor"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#1B100B]">
                      {PARTNERSHIP_CONTENT.sponsorGathering.heading}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#1B100B]/75 sm:text-base">
                      {PARTNERSHIP_CONTENT.sponsorGathering.subcopy}
                    </p>

                    <p className="mt-6 text-xs font-bold text-[#1B100B]">
                      {PARTNERSHIP_CONTENT.sponsorGathering.selectorLabel}
                    </p>

                    <div
                      role="radiogroup"
                      aria-label="Select a 2027 city gathering to sponsor"
                      className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3"
                    >
                      {PARTNERSHIP_CONTENT.sponsorGathering.cities.map((item) => {
                        const isSelected = selectedCity === item.city;
                        return (
                          <button
                            key={item.city}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            onClick={() => setSelectedCity(item.city)}
                            className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A00] ${
                              isSelected
                                ? 'border-[#FF9A00] bg-[#F7EBDC]'
                                : 'border-[#1B100B]/15 bg-white hover:border-[#FF9A00]'
                            }`}
                          >
                            <div>
                              <span className="block font-display text-sm font-bold text-[#1B100B]">
                                {item.city}
                              </span>
                              <span className="mt-0.5 block text-xs text-[#1B100B]/60">
                                {item.month}
                              </span>
                            </div>

                            <span
                              aria-hidden="true"
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                                isSelected
                                  ? 'border-[#1B100B] bg-white'
                                  : 'border-[#1B100B]/45 bg-white'
                              }`}
                            >
                              {isSelected && (
                                <span className="h-2 w-2 rounded-full bg-[#1B100B]" />
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-7 flex flex-col items-start gap-4">
                      <a
                        href={sponsorMailtoHref}
                        className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-full bg-[#1B100B] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#322018] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A00] whitespace-nowrap shrink-0"
                      >
                        <span>Email us about {selectedCity}</span>
                        <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </a>

                      <p className="text-xs text-[#1B100B]/70 sm:text-sm">
                        {PARTNERSHIP_CONTENT.sponsorGathering.instagramPrompt}{' '}
                        <a
                          href={SITE_LINKS.INSTAGRAM_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#1B100B] underline underline-offset-4 transition-colors hover:text-[#E55A00]"
                        >
                          {SITE_LINKS.INSTAGRAM_HANDLE}
                        </a>
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
