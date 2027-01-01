export interface NavLinkItem {
  label: string;
  href: string;
}

export interface HeroMetric {
  value: string;
  caption: string;
}

export type TourCityName = 'Port Harcourt' | 'Owerri' | 'Lagos';

export interface TourCityItem {
  id: string;
  month: string;
  city: TourCityName;
  description: string;
  imageSrc: string;
  imageAlt: string;
  placeholderNote: string;
}

export interface VisionItem {
  number: string;
  text: string;
}

export interface PastEditionItem {
  id: string;
  edition: string;
  year: string;
  title: string;
  actionLabel: 'WATCH VIDEO' | 'VIEW PHOTOS' | 'LATEST';
  actionUrl: string;
  imageSrc: string;
  imageAlt: string;
  placeholderNote: string;
}

export interface CommunityCardItem {
  id: string;
  title: string;
  description: string;
  descriptionLines?: string[];
  ctaLabel: string;
  href: string;
  isExternal: boolean;
}

export interface BankTransferDetails {
  accountName: string;
  accountNumber: string;
  bankName: string;
  thankYouNote: string;
}

export const SITE_LINKS = {
  YOUTUBE_CHANNEL_URL: 'https://www.youtube.com/watch?v=HwQ8FQnzc5k',
  WHATSAPP_URL:
    'https://chat.whatsapp.com/Lb5FqEXqfJD20C5Z0ticVD?s=cl&p=i&iam=2',
  INSTAGRAM_URL: 'https://www.instagram.com/_theworshiproom/',
  INSTAGRAM_HANDLE: '@_theworshiproom',
  PARTNERSHIP_FORM_URL:
    'https://docs.google.com/forms/d/e/1FAIpQLSfaySb8JjnLGM3gCnTh7ZcpHyVoiXcleYVWJchW41395FFBMw/viewform?usp=header',
  SUBSTACK_URL: 'https://open.substack.com/pub/worshiproom',
  FIRST_LETTER_URL: 'https://worshiproom.substack.com/p/the-room-letter',
  LINKTREE_URL: 'https://linktr.ee/worship_roomcommunity',
  CONTACT_EMAIL: 'worshiproomcommunity@gmail.com',
  CONTACT_PHONE: '+234 905 800 9328',
  CONTACT_PHONE_HREF: 'tel:+2349058009328',
  EDITION_1_VIDEO_URL: 'https://youtu.be/ixuPabN_YJk?si=cR3aaeFvL6P6PKnm',
  EDITION_2_PHOTOS_URL:
    'https://drive.google.com/drive/folders/1S8Bm0eeiS9Rt4flE25JpekAzjM81Yil-?usp=sharing',
  EDITION_3_PHOTOS_URL: 'https://shutterbox62.pixieset.com/worshiproom30/',
  EDITION_4_PHOTOS_URL:
    'https://drive.google.com/drive/folders/1WeawBGP2oFRBYOaMupaxS_z7qLx7iEmz',
  EDITION_5_PHOTOS_URL: 'https://benjaminvictory.pixieset.com/worshiproomlagos/',
} as const;

export const MEDIA_ASSETS = {
  // Replace with your light/dark logo file paths (e.g. '/images/logo-dark.png') when ready.
  // Leave empty string to display the built-in typographic Worship Room emblem.
  LOGO_DARK_URL: '',
  LOGO_LIGHT_URL: '',
  HERO_IMAGE_URL: '/assets/aistudio/WR_SITE_d43da8ac.png',
  HERO_IMAGE_ALT: 'Young believers gathered in heartfelt worship at Worship Room',
  ABOUT_OUTREACH_IMAGE_URL: '/images/uchechi-peace-web.jpg',
  ABOUT_OUTREACH_IMAGE_ALT: 'Uchechi Peace holding a Worship Room sign outdoors',
  COMMUNITY_BACKDROP_IMAGE_URL: '/images/Seat.png',
  COMMUNITY_BACKDROP_IMAGE_ALT: 'Worship Room believers connecting in fellowship between gatherings',
  PARTNER_CROWD_IMAGE_URL: '/images/Stand.png',
  PARTNER_CROWD_IMAGE_ALT: 'Hands lifted in worship during a Worship Room gathering',
  NEWSLETTER_BG_IMAGE_URL: '/assets/aistudio/01___Envelope_pattern_bf0fe148.png',
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Events', href: '#events' },
  { label: 'About', href: '#about' },
  { label: 'Join', href: '#join' },
  { label: 'Partner', href: '#partner' },
];

export const HERO_CONTENT = {
  headline: 'A time to worship together.',
  headlineLead: 'A time to worship',
  headlineAccent: 'together.',
  subcopy:
    'Worship Room is a family of young believers who gather to intimately experience God in worship, the word and prayers. No pressure, no performance',
  subcopyLines: [
    'Worship Room is a family of young believers who',
    'gather to intimately experience God in worship, the',
    'word and prayers. No pressure, no performance',
  ],
  primaryCta: 'Watch on Youtube',
  secondaryCta: 'Partner 2027',
  scriptureRef: 'HEBREWS 10:24-25',
  scriptureText:
    'We gather to stir one another up in love and good works, not neglecting the gathering of the saints.',
  scriptureLines: [
    'We gather to stir one another up in love and',
    'good works, not neglecting the gathering of the',
    'saints.',
  ],
  mobileScriptureLines: [
    'We gather to stir one another up in love and',
    'good works, not neglecting the gathering of',
    'the saints.',
  ],
  metrics: [
    { value: 'Since 2021', caption: 'Born in one small room' },
    { value: '5 editions', caption: 'Each one bigger than the last' },
    { value: '3 cities in 2027', caption: 'Port Harcourt, Owerri and Lagos' },
  ] satisfies HeroMetric[],
};

export const TOUR_2027_CONTENT = {
  heading: '2027: three cities, Christ unveiled.',
  subcopy:
    "This year's goal is revealing Christ and fostering oneness within the body of Christ. No distractions, just worship.",
  subcopyLines: [
    "This year's goal is revealing Christ and fostering oneness within the body of Christ. No",
    'distractions, just worship.',
  ],
  cities: [
    {
      id: 'port-harcourt',
      month: 'June',
      city: 'Port Harcourt',
      description: 'Indoor worship in an enclosed space',
      imageSrc: '/images/Port Harcourt.png',
      imageAlt: 'Port Harcourt indoor worship gathering in an enclosed space',
      placeholderNote: 'Photo placeholder · Port Harcourt (June)',
    },
    {
      id: 'owerri',
      month: 'June',
      city: 'Owerri',
      description: 'An indoor gathering with circular seating.',
      imageSrc: '/images/Owerri.png',
      imageAlt: 'Owerri indoor gathering with circular seating',
      placeholderNote: 'Photo placeholder · Owerri (June)',
    },
    {
      id: 'lagos',
      month: 'October',
      city: 'Lagos',
      description: 'A live-recorded night of worship.',
      imageSrc: '/images/Lagos.png',
      imageAlt: 'Lagos live-recorded night of worship',
      placeholderNote: 'Photo placeholder · Lagos (October)',
    },
  ] satisfies TourCityItem[],
};

export const ABOUT_VISION_CONTENT = {
  heading: 'Come as you are. Leave closer to God.',
  headingLine1: 'Come as you are. Leave',
  headingLine2: 'closer to God.',
  paragraphs: [
    'We are a vibrant community of young believers passionate about spreading the Gospel of Jesus Christ through worship, prayer and the Word.',
    'Uchechi Peace founded Worship Room in 2021 from an intimate worship gathering. It has grown into a movement that draws thousands of young people hungry for genuine intimacy with God and healing.',
    'We exist to build a community where people can freely experience God’s love, share their struggles and worship without pretence or pressure.',
  ],
  paragraphLines: [
    [
      'We are a vibrant community of young believers passionate about',
      'spreading the Gospel of Jesus Christ through worship, prayer and the',
      'Word.',
    ],
    [
      'Uchechi Peace founded Worship Room in 2021 from an intimate',
      'worship gathering. It has grown into a movement that draws',
      'thousands of young people hungry for genuine intimacy with God and',
      'healing.',
    ],
    [
      'We exist to build a community where people can freely experience',
      'God’s love, share their struggles and worship without pretence or',
      'pressure.',
    ],
  ],
  quote: 'To stir one another up in love and good works.',
  founder: {
    initials: 'UP',
    name: 'Uchechi Peace',
    role: 'Founder and convener',
  },
  visionHeading: 'Our vision',
  visionIntro:
    'To create an atmosphere where young people, whether deeply rooted in faith or seeking meaning, can encounter God through worship. We aim to:',
  visionItems: [
    { number: '01', text: 'Spread the Gospel with clarity and truth.' },
    { number: '02', text: 'Cultivate a lifestyle of intimacy with God.' },
    { number: '03', text: 'Break down religious misconceptions.' },
    { number: '04', text: 'Restore broken hearts and renew minds.' },
    {
      number: '05',
      text: 'Build a family-like, Christ-centred community of creative, purpose-driven youths.',
    },
  ] satisfies VisionItem[],
};

export const PAST_EVENTS_CONTENT = {
  heading: 'Our Past Events',
  editions: [
    {
      id: 'edition-1',
      edition: 'Edition 1.0',
      year: '2021',
      title: 'An intimate gathering in a small room',
      actionLabel: 'WATCH VIDEO',
      actionUrl: SITE_LINKS.EDITION_1_VIDEO_URL,
      imageSrc: '/images/Edition1.png',
      imageAlt: 'Worship Room Edition 1.0 in 2021',
      placeholderNote: 'Photo placeholder · Edition 1.0 (2021)',
    },
    {
      id: 'edition-2',
      edition: 'Edition 2.0',
      year: '2022',
      title: 'Picnic Style',
      actionLabel: 'VIEW PHOTOS',
      actionUrl: SITE_LINKS.EDITION_2_PHOTOS_URL,
      imageSrc: '/images/Edition2.png',
      imageAlt: 'Worship Room Edition 2.0 Picnic Style in 2022',
      placeholderNote: 'Photo placeholder · Edition 2.0 (2022)',
    },
    {
      id: 'edition-3',
      edition: 'Edition 3.0',
      year: '2023',
      title: 'Worship and Paint',
      actionLabel: 'VIEW PHOTOS',
      actionUrl: SITE_LINKS.EDITION_3_PHOTOS_URL,
      imageSrc: '/images/Edition3.png',
      imageAlt: 'Worship Room Edition 3.0 Worship and Paint in 2023',
      placeholderNote: 'Photo placeholder · Edition 3.0 (2023)',
    },
    {
      id: 'edition-4',
      edition: 'Edition 4.0',
      year: '2024',
      title: 'Worship Experience',
      actionLabel: 'VIEW PHOTOS',
      actionUrl: SITE_LINKS.EDITION_4_PHOTOS_URL,
      imageSrc: '/images/Edition4.png',
      imageAlt: 'Worship Room Edition 4.0 Worship Experience in 2024',
      placeholderNote: 'Photo placeholder · Edition 4.0 (2024)',
    },
    {
      id: 'edition-5',
      edition: 'Edition 5.0',
      year: 'Lagos Edition, October 2025',
      title: 'Our largest yet, with hundreds gathered',
      actionLabel: 'LATEST',
      actionUrl: SITE_LINKS.EDITION_5_PHOTOS_URL,
      imageSrc: '/images/Edition5.png',
      imageAlt: 'Worship Room Edition 5.0 Lagos Edition in October 2025',
      placeholderNote: 'Photo placeholder · Edition 5.0 (2025)',
    },
  ] satisfies PastEditionItem[],
};

export const COMMUNITY_HUB_CONTENT = {
  heading: 'There is a seat for you',
  subcopy:
    'Worship Room is a family you can belong to between gatherings, too. Here is how to step in.',
  cards: [
    {
      id: 'whatsapp',
      title: 'Join the WhatsApp community',
      description: 'Get event details, prayer points and updates first.',
      ctaLabel: 'JOIN OUR WHATSAPP COMMUNITY',
      href: SITE_LINKS.WHATSAPP_URL,
      isExternal: true,
    },
    {
      id: 'instagram',
      title: 'Follow us on Instagram',
      description: 'See moments from past gatherings and announcements as they drop.',
      descriptionLines: [
        'See moments from past gatherings and',
        'announcements as they drop.',
      ],
      ctaLabel: 'FOLLOW @_THEWORSHIPROOM',
      href: SITE_LINKS.INSTAGRAM_URL,
      isExternal: true,
    },
    {
      id: 'events-cta',
      title: 'Come and worship',
      description:
        'Pick the 2027 gathering nearest to you and bring a friend, follow us to get updates on the event.',
      descriptionLines: [
        'Pick the 2027 gathering nearest to you and bring',
        'a friend, follow us to get updates on the event.',
      ],
      ctaLabel: 'FIND A GATHERING',
      href: '#events',
      isExternal: false,
    },
  ] satisfies CommunityCardItem[],
};

export const PARTNERSHIP_CONTENT = {
  heading: 'Stand with Worship Room.',
  headingLine1: 'Stand with',
  headingLine2: 'Worship Room.',
  subcopy:
    'Three ways to help young people meet God in 2027. Pick the one that fits you.',
  subcopyLines: [
    'Three ways to help young people meet God in 2027.',
    'Pick the one that fits you.',
  ],
  tabs: [
    { id: 'give', step: '01', label: 'Give once' },
    { id: 'partner', step: '02', label: 'Partner long term' },
    { id: 'sponsor', step: '03', label: 'Sponsor a gathering' },
  ] as const,
  giveOnce: {
    heading: 'Build the room where people meet God',
    subcopy:
      "Partner with us to bring Worship Room to Port Harcourt, Owerri or Lagos in 2027. Cover a venue, the sound or a full gathering, and we'll show you what your support made possible.",
    subcopyLines: [
      "Partner with us to bring Worship Room to Port Harcourt, Owerri or Lagos in 2027. Cover a venue, the sound or a full gathering, and we'll show you what your support made possible.",
    ],
    bankDetails: {
      accountName: 'The Worship room Ministry',
      accountNumber: '2049728714',
      bankName: 'First Bank',
      thankYouNote:
        'After you give, please send us a short message so we can say thank you.',
    } satisfies BankTransferDetails,
  },
  partnerLongTerm: {
    heading: 'Walk with us for the long run',
    subcopy:
      'Companies, ministries, and individuals are welcome to partner with Worship Room throughout the year.',
    subcopyLines: [
      'Companies, ministries, and individuals are welcome to partner',
      'with Worship Room throughout the year.',
    ],
    ctaLabel: 'Open the partnership form',
    ctaCaption: 'Opens in Google Forms',
    nextHeading: 'What happens next',
    nextCopy:
      'After you submit the form, our team will reach out to plan how you can get involved.',
    nextCopyLines: [
      'After you submit the form, our team will reach out to plan how you can get',
      'involved.',
    ],
  },
  sponsorGathering: {
    heading: 'Back a gathering in your city',
    subcopy: 'Choose a gathering below, then email us about sponsoring it.',
    selectorLabel: 'Choose a gathering',
    cities: [
      { city: 'Port Harcourt' as TourCityName, month: 'June' },
      { city: 'Owerri' as TourCityName, month: 'June' },
      { city: 'Lagos' as TourCityName, month: 'October' },
    ],
    defaultCity: 'Lagos' as TourCityName,
    instagramPrompt: 'Or message us on Instagram:',
  },
};

export const NEWSLETTER_CONTENT = {
  eyebrow: 'THE WORSHIP ROOM NEWSLETTER',
  heading: 'Making Room',
  body: 'We started a newsletter, a space to spend more time in the Word, have conversations about Jesus, think more deeply about our faith and explore what it means to live for Him.',
  bodyLines: [
    'We started a newsletter, a space to spend more time in the Word,',
    'have conversations about Jesus, think more deeply about our faith',
    'and explore what it means to live for Him.',
  ],
  primaryCta: 'Read our first letter',
  secondaryCta: 'Subscribe on Substack',
};

export const FOOTER_CONTENT = {
  tagline: 'A time to worship together.',
  copyright: '© 2027 Worship Room. All rights reserved.',
};
