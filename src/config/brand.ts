export const brand = {
  /** Spelling as on the Gjilan practice sign (Ortopedia Dora). VERIFY official professional title. */
  name: 'Qëndrim Hajdari',
  displayName: 'Dr. Qëndrim Hajdari',
  wordmark: 'QËNDRIM HAJDARI',
  monogram: 'QH',
  tagline: 'Ortoped & Traumatolog',
  specialty: 'Ortoped',
  social: {
    instagram: 'https://www.instagram.com/dr.qendrimhajdari',
  },
  /** [PHONE_NUMBER] / [BUSINESS_EMAIL] – set via env once verified */
  /** From the Gjilan practice sign: "Dr. Qëndrim Hajdari, Ortoped, +383 45 592 399" */
  phone: process.env.NEXT_PUBLIC_PRACTICE_PHONE || '+383 45 592 399',
  email: process.env.NEXT_PUBLIC_PRACTICE_EMAIL || '',
  colors: {
    teal: '#0C6E7E',
    navy: '#0C4D6A',
    ice: '#B8DCE4',
    tint: '#EBF5F7',
    mist: '#F7FAFB',
    white: '#FFFFFF',
    charcoal: '#3E505B',
  },
} as const;
