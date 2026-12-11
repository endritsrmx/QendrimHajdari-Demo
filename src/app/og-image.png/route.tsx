import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { KNEE_PATHS } from '@/components/brand/Logo';

export const dynamic = 'force-static';

export async function GET() {
  const [serif, sans] = await Promise.all([
    readFile(join(process.cwd(), 'src/assets/newsreader-latin-500-normal.woff')),
    readFile(join(process.cwd(), 'src/assets/instrument-sans-latin-500-normal.woff')),
  ]);
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#FFFFFF', color: '#0C4D6A' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 80, width: 780 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <svg width="84" height="84" viewBox="0 0 64 64" fill="none">
              {Object.values(KNEE_PATHS).map((d) => (
                <path key={d} d={d} stroke="#0C6E7E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              ))}
            </svg>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontFamily: 'Newsreader', fontSize: 40 }}>Dr. Qëndrim Hajdari</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8 }}>
                <div style={{ width: 28, height: 1, background: '#0C6E7E' }} />
                <div style={{ fontFamily: 'Instrument', fontSize: 15, letterSpacing: 6, color: '#3E505B' }}>ORTOPED</div>
                <div style={{ width: 28, height: 1, background: '#0C6E7E' }} />
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', fontFamily: 'Newsreader', fontSize: 78, lineHeight: 1.05 }}>
            <div>Saktësi në ortopedi.</div>
            <div style={{ color: '#0C6E7E' }}>Besim në çdo lëvizje.</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, fontFamily: 'Instrument', fontSize: 22, color: '#3E505B' }}>
            <div style={{ display: 'flex', background: '#0C6E7E', color: '#FFFFFF', borderRadius: 999, padding: '12px 26px' }}>+383 45 592 399</div>
            Prishtinë &amp; Gjilan
          </div>
        </div>
        <div style={{ display: 'flex', flex: 1, background: '#EBF5F7', borderBottomLeftRadius: 220, alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ display: 'flex', width: 300, height: 300, borderRadius: 999, border: '1.5px solid #B8DCE4' }} />
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Newsreader', data: serif, weight: 500, style: 'normal' },
        { name: 'Instrument', data: sans, weight: 500, style: 'normal' },
      ],
    },
  );
}
