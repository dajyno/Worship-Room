'use client';

import { useState } from 'react';
import { Flame } from 'lucide-react';
import { MEDIA_ASSETS } from '@/src/data/worshipRoom';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
}

export default function BrandLogo({ variant = 'dark' }: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const logoSrc =
    variant === 'light' ? MEDIA_ASSETS.LOGO_LIGHT_URL : MEDIA_ASSETS.LOGO_DARK_URL;
  const textColor = variant === 'light' ? 'text-[#FBF7F0]' : 'text-[#1B100B]';
  const cutoutColor = variant === 'light' ? 'text-[#1B100B]' : 'text-white';

  if (logoSrc && !imgFailed) {
    return (
      <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoSrc}
          alt="Worship Room"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-9 w-auto object-contain"
        />
        <span
          className={`font-display text-[17px] font-bold leading-[1.02] tracking-tight ${textColor}`}
        >
          <span className="block">Worship</span>
          <span className="block">Room</span>
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <span
        aria-hidden="true"
        className="brand-gradient inline-flex h-10 w-10 items-end justify-center rounded-b-lg pb-1.5"
        style={{
          clipPath: 'polygon(50% 4%, 100% 36%, 100% 100%, 0% 100%, 0% 36%)',
        }}
      >
        <Flame
          className={`h-5 w-5 fill-current ${cutoutColor}`}
          strokeWidth={1.75}
        />
      </span>
      <span
        className={`font-display text-[17px] font-bold leading-[1.02] tracking-tight ${textColor}`}
      >
        <span className="block">Worship</span>
        <span className="block">Room</span>
      </span>
    </span>
  );
}
