import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Dr. Qëndrim Hajdari – Orthopaedic & Trauma Surgery',
    short_name: 'Dr. Hajdari',
    start_url: '/sq',
    display: 'browser',
    background_color: '#F7FAFB',
    theme_color: '#0C4D6A',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }],
  };
}
