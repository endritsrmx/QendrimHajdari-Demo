import { Bandage, Bone, Dumbbell } from 'lucide-react';
import { KneeMark } from '@/components/brand/Logo';
import type { SpecialtyGroup } from '@/content/specialties';
import { cn } from '@/lib/cn';

/** Line icon per specialty group – the knee uses the brand mark itself. */
export function GroupIcon({ id, className, tone = 'teal' }: { id: SpecialtyGroup['id']; className?: string; tone?: 'teal' | 'light' }) {
  if (id === 'knee') return <KneeMark tone={tone === 'teal' ? 'teal' : 'light'} strokeWidth={2.6} className={cn('size-7', className)} />;
  const Icon = { replacement: Bone, trauma: Bandage, sports: Dumbbell }[id];
  return <Icon aria-hidden strokeWidth={1.75} className={cn('size-7', tone === 'teal' ? 'text-teal' : 'text-white', className)} />;
}
