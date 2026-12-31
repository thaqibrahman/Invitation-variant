export type ThemeId = 'ivory' | 'midnight' | 'terracotta';

export interface ThemePreset {
  id: ThemeId;
  label: string;
  swatch: string;
  ring: string;
}

export interface TimelineEvent {
  time: string;
  title: string;
  location: string;
  note: string;
}

export interface AttireSwatch {
  name: string;
  hex: string;
}

export interface WeddingConfig {
  bismillah: string;
  bismillahTranslation: string;
  editionLabel: string;
  invitationLead: string;
  partnerOne: {
    firstName: string;
    fullName: string;
    initial: string;
    qualification?: string[];
    parentsLine: string;
  };
  partnerTwo: {
    firstName: string;
    fullName: string;
    initial: string;
    qualification?: string[];
    parentsLine: string;
  };
  requestLine: string;
  quote: {
    text: string;
    attribution: string;
  };
  date: {
    /** ISO timestamp with timezone offset for accurate countdown */
    iso: string;
    /** Duration in hours for calendar export */
    durationHours: number;
    dayOfWeek: string;
    month: string;
    day: string;
    year: string;
    hijriDisplay: string;
    timeDisplay: string;
    timezoneLabel: string;
  };
  venue: {
    name: string;
    subline: string;
    addressLine1: string;
    addressLine2: string;
    fullAddress: string;
    cityShort: string;
  };
  events: TimelineEvent[];
  dressCode: {
    title: string;
    description: string;
    swatches: AttireSwatch[];
  };
  rsvp: {
    deadline: string;
    note: string;
  };
  closingLine: string;
  hashtag: string;
}

export const THEME_PRESETS: ThemePreset[] = [
  { id: 'ivory', label: 'Ivory & Cypress', swatch: '#f6f0e4', ring: '#425243' },
  { id: 'midnight', label: 'Nocturne & Gold', swatch: '#14191e', ring: '#c8a96e' },
  { id: 'terracotta', label: 'Linen & Sienna', swatch: '#f4e9df', ring: '#9c5a44' },
];

export const WEDDING_DATA: WeddingConfig = {
  bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  bismillahTranslation: 'In the name of ALLAH, the most beneficent & most merciful',
  editionLabel: 'The Engagement Invitation',
  invitationLead: 'Mrs. & Mr. Mohammed Arshu Rahman',
  partnerOne: {
    firstName: '',
    fullName: '',
    initial: '',
    qualification: [],
    parentsLine: '',
  },
  partnerTwo: {
    firstName: 'Syed Mukhtar Uddin',
    fullName: 'Syed Mukhtar Uddin',
    initial: 'M',
    qualification: [
      '(M.S. in Data Science, USA)',
      '(Pursuing Ph.D. in Business Intelligence & Data)',
    ],
    parentsLine: 'Son of Mr. & Mrs. Syed Iftekhar Uddin',
  },
  requestLine:
    'Solicit your gracious presence with family on the auspicious occasion of the Engagement (Ceremony) of their daughter',
  quote: {
    text: 'May Allah bless you, shower His blessings upon you, and unite you both in goodness.',
    attribution: 'Prophetic Dua · Sunan Abi Dawud, 2130',
  },
  date: {
    iso: '2027-01-02T20:00:00+05:30',
    durationHours: 7,
    dayOfWeek: 'Saturday',
    month: 'January',
    day: '02',
    year: '2027',
    hijriDisplay: '23 Rajab 1448 AH',
    timeDisplay: '8:00 PM',
    timezoneLabel: 'IST',
  },
  venue: {
    name: 'Sahara Banquet Hall',
    subline: 'Musheerabad',
    addressLine1: 'Raja Deluxe Complex, Street Number 7',
    addressLine2: 'Musheerabad, Zamistanpur, Hyderabad, Telangana 500020',
    fullAddress:
      'Sahara Banquet Hall, Raja Deluxe Complex, Street Number 7, Musheerabad, Zamistanpur, Hyderabad, Telangana 500020',
    cityShort: 'Musheerabad, Hyderabad',
  },
  events: [
    {
      time: '16:30',
      title: 'The Ceremony',
      location: 'Cypress Courtyard',
      note: 'Exchange of rings beneath the olive terrace',
    },
    {
      time: '17:30',
      title: 'Aperitivo Hour',
      location: 'Belvedere Loggia',
      note: 'Chilled sparkling wine & string quartet at golden hour',
    },
    {
      time: '19:30',
      title: 'Candlelit Dinner',
      location: 'The Glass Orangery',
      note: 'Seasonal Tuscan supper, toasts & cutting of the cake',
    },
    {
      time: '22:00',
      title: 'Under the Stars',
      location: 'Garden Pavilion',
      note: 'First dance, late-night espresso & dancing',
    },
  ],
  dressCode: {
    title: 'Black Tie Optional',
    description:
      'Evening gowns in flowing silk or tailored dark suits. Light garden-friendly tones inspired by the hillside are warmly welcomed.',
    swatches: [
      { name: 'Cypress', hex: '#435344' },
      { name: 'Champagne', hex: '#cbb289' },
      { name: 'Slate', hex: '#4d5c68' },
      { name: 'Terracotta', hex: '#a4644e' },
      { name: 'Obsidian', hex: '#232629' },
    ],
  },
  rsvp: {
    deadline: 'We would be honored by your presence',
    note: 'Please grace this joyous occasion with your warmth, blessings, and prayers.',
  },
  closingLine: 'Reception to follow · Adults-only evening',
  hashtag: '',
};
