// Combined icon map — merges all technique icon sets
import { essentialIcons } from './icons-essentials';
import { exploreIcons1 } from './icons-explore1';
import { exploreIcons2 } from './icons-explore2';

export const techniqueIcons: Record<string, string> = {
  ...essentialIcons,
  ...exploreIcons1,
  ...exploreIcons2,
};
