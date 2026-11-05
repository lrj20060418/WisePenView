import { icons, type LucideIcon } from 'lucide-react';

import { isLucideIconName } from './iconCatalog';

export function resolveLucideIcon(name: string | null | undefined): LucideIcon | undefined {
  if (!name || !isLucideIconName(name)) return undefined;
  return icons[name as keyof typeof icons];
}
