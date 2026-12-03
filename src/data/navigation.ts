import { sectionIds } from './business';
import type { Translation } from './translations';

export interface NavItem {
  id: string;
  label: (t: Translation) => string;
}

/** Primary navigation, in page order. Shared by navbar, mobile menu and footer. */
export const navItems: readonly NavItem[] = [
  { id: sectionIds.home, label: (t) => t.nav.home },
  { id: sectionIds.rooms, label: (t) => t.nav.rooms },
  { id: sectionIds.facilities, label: (t) => t.nav.facilities },
  { id: sectionIds.gallery, label: (t) => t.nav.gallery },
  { id: sectionIds.location, label: (t) => t.nav.location },
];
