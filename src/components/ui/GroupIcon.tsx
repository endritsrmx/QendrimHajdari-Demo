import { MedicalIcon } from '@/components/icons/MedicalIcon';
import type { MedicalIconName } from '@/components/icons/medical-paths';
import type { SpecialtyGroup } from '@/content/specialties';
import { cn } from '@/lib/cn';

const ICON: Record<SpecialtyGroup['id'], MedicalIconName> = {
  knee: 'joint',
  replacement: 'scalpel',
  trauma: 'bandage',
  sports: 'foot',
};

/** Icon per specialty group, from the practice's medical icon set. */
export function GroupIcon({ id, className, tone = 'teal' }: { id: SpecialtyGroup['id']; className?: string; tone?: 'teal' | 'light' }) {
  return <MedicalIcon name={ICON[id]} className={cn('size-7', tone === 'teal' ? 'text-teal' : 'text-white', className)} />;
}
