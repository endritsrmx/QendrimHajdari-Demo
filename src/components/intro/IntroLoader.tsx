'use client';

import { useEffect, useRef, useState } from 'react';
import { KneeMark, Specialty } from '@/components/brand/Logo';
import { setScrollLocked } from '@/components/animations/MotionProvider';

export const INTRO_SESSION_KEY = 'qh-intro-seen';

/** Counter 0 → 100 (ms), a short hold, then the panel lifts away. Total ≈ 4.5 s. */
const COUNT_MS = 3400;
const HOLD_MS = 250;
const LIFT_MS = 850;

/**
 * Home intro: deep navy stage, the knee mark draws itself while a counter runs 0–100,
 * then the panel lifts (transform only) and the hero reveals. Once per session.
 * Activated pre-paint by the inline script in app/[locale]/layout.tsx (`html.intro-pending`);
 * never shown without JS or under reduced motion.
 */
export function IntroLoader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    const root = rootRef.current;
    if (!root || !html.classList.contains('intro-pending')) {
      setGone(true);
      return;
    }
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {}
    setScrollLocked(true);

    let raf = 0;
    let hold = 0;
    let finished = false;
    const start = performance.now();
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    const finish = () => {
      if (finished) return;
      finished = true;
      // keep the overlay displayed while it lifts (removing the class would hide it via CSS)
      root.style.display = 'grid';
      root.style.position = 'fixed';
      root.style.inset = '0';
      root.style.zIndex = '60';
      html.classList.remove('intro-pending');
      setScrollLocked(false);
      window.dispatchEvent(new Event('qh:intro-reveal'));
      const lift = root.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-100%)' }], {
        duration: LIFT_MS,
        easing: 'cubic-bezier(0.77, 0, 0.175, 1)',
        fill: 'forwards',
      });
      lift.onfinish = () => setGone(true);
    };

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / COUNT_MS);
      const v = ease(p);
      if (countRef.current) countRef.current.textContent = String(Math.round(v * 100));
      if (barRef.current) barRef.current.style.transform = `scaleX(${v})`;
      if (p < 1) raf = requestAnimationFrame(tick);
      else hold = window.setTimeout(finish, HOLD_MS);
    };
    raf = requestAnimationFrame(tick);
    const failsafe = window.setTimeout(finish, COUNT_MS + HOLD_MS + 2500);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(failsafe);
      window.clearTimeout(hold);
      if (!finished) {
        html.classList.remove('intro-pending');
        setScrollLocked(false);
        window.dispatchEvent(new Event('qh:intro-reveal'));
      }
    };
  }, []);

  if (gone) return null;

  return (
    <div ref={rootRef} className="qh-intro bg-navy text-white" aria-hidden>
      <div className="flex flex-col items-center gap-6">
        <KneeMark tone="ice" draw className="qh-intro__mark size-20" strokeWidth={2} />
        <div className="flex flex-col items-center gap-2.5">
          <span className="font-serif text-[1.375rem] leading-none text-white">Dr. Qëndrim Hajdari</span>
          <Specialty tone="light" />
        </div>
        <div className="mt-6 flex flex-col items-center gap-3">
          <span className="qh-intro__bar">
            <span ref={barRef} />
          </span>
          <span className="font-num w-12 text-center text-[0.75rem] text-ice">
            <span ref={countRef}>0</span>%
          </span>
        </div>
      </div>
    </div>
  );
}
