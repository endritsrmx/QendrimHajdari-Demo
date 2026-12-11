import type { IllustrationId, Localized } from './types';
import type { TreatmentId } from './treatment-slugs';

/**
 * Specialties grouped by joint / field – used by the header dropdown, the mobile menu,
 * the home showcase and the footer. Client-safe: only short labels, no long medical texts.
 * Every treatment links to its existing detail page (content/treatments.ts).
 */
export interface SpecialtyGroup {
  id: 'knee' | 'replacement' | 'trauma' | 'sports';
  title: Localized;
  text: Localized;
  illustration: IllustrationId;
  treatments: TreatmentId[];
}

export const treatmentShortTitles: Record<TreatmentId, Localized> = {
  acl: { sq: 'Ligamenti i kryqëzuar (ACL)', en: 'ACL injuries' },
  meniscus: { sq: 'Dëmtimet e meniskut', en: 'Meniscus injuries' },
  'knee-joint': { sq: 'Sëmundjet e gjurit dhe nyjeve', en: 'Knee & joint conditions' },
  'joint-replacement': { sq: 'Zëvendësimi i nyjeve', en: 'Joint replacement' },
  trauma: { sq: 'Traumatologjia ortopedike', en: 'Orthopaedic trauma' },
  sports: { sq: 'Mjekësia sportive', en: 'Sports medicine' },
};

export const specialtyGroups: SpecialtyGroup[] = [
  {
    id: 'knee',
    title: { sq: 'Gjuri', en: 'Knee' },
    text: {
      sq: 'Lëndimet e ligamenteve dhe të meniskut, si dhe ankesat e nyjës së gjurit – nga vlerësimi i parë deri te plani i trajtimit.',
      en: 'Ligament and meniscus injuries and conditions of the knee joint – from the first assessment to the treatment plan.',
    },
    illustration: 'acl',
    treatments: ['acl', 'meniscus', 'knee-joint'],
  },
  {
    id: 'replacement',
    title: { sq: 'Endoproteza', en: 'Joint replacement' },
    text: {
      sq: 'Këshillim për pacientët me ndryshime të avancuara të nyjeve, kur masat konservative nuk mjaftojnë më.',
      en: 'Guidance for patients with advanced joint changes when conservative measures are no longer sufficient.',
    },
    illustration: 'joint-replacement',
    treatments: ['joint-replacement'],
  },
  {
    id: 'trauma',
    title: { sq: 'Traumatologji', en: 'Trauma surgery' },
    text: {
      sq: 'Vlerësim dhe trajtim i lëndimeve të kockave dhe nyjeve pas aksidenteve ose rrëzimeve.',
      en: 'Assessment and treatment of bone and joint injuries following accidents or falls.',
    },
    illustration: 'trauma',
    treatments: ['trauma'],
  },
  {
    id: 'sports',
    title: { sq: 'Mjekësi sportive', en: 'Sports medicine' },
    text: {
      sq: 'Kujdes për lëndimet sportive dhe këshillim për një rikthim të sigurt dhe të strukturuar në aktivitet.',
      en: 'Care for sports injuries and guidance towards a safe, structured return to activity.',
    },
    illustration: 'sports',
    treatments: ['sports'],
  },
];
