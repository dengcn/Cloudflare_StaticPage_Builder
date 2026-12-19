import type { Category, SiteConfig } from '../types';
import { restaurantPreset } from './restaurant';
import { lawyerPreset } from './lawyer';
import { dentistPreset } from './dentist';
import { accountantPreset } from './accountant';
import { marketingPreset } from './marketing';
import { retailPreset } from './retail';
import { consultingPreset } from './consulting';
import { veterinarianPreset } from './veterinarian';

/**
 * Every category preset, keyed by category. `active-client.ts` imports one of
 * these; nothing else needs to change when a client switches category.
 */
export const presets: Record<Category, SiteConfig> = {
  restaurant: restaurantPreset,
  lawyer: lawyerPreset,
  dentist: dentistPreset,
  accountant: accountantPreset,
  marketing: marketingPreset,
  retail: retailPreset,
  consulting: consultingPreset,
  veterinarian: veterinarianPreset,
};

export function getPreset(category: Category): SiteConfig {
  return presets[category];
}

export {
  restaurantPreset,
  lawyerPreset,
  dentistPreset,
  accountantPreset,
  marketingPreset,
  retailPreset,
  consultingPreset,
  veterinarianPreset,
};