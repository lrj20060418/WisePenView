import { icons } from 'lucide-react';

import type { IconColorPreset } from './index.type';

/** 全量 Lucide 名称（运行时从已装包读取，随 lucide-react 升级自动变） */
export const LUCIDE_ICON_NAMES = Object.keys(icons).sort((a, b) => a.localeCompare(b));

export interface IconPickerCategory {
  id: string;
  labelKey: string;
  icons: string[];
}

/**
 * 精选分类：偏 Skill / 学习工作流场景，默认网格只展示这些。
 * 搜索时再扫全量 `LUCIDE_ICON_NAMES`。
 */
export const ICON_PICKER_CATEGORIES: IconPickerCategory[] = [
  {
    id: 'learning',
    labelKey: 'iconPicker.category.learning',
    icons: [
      'BookOpen',
      'BookMarked',
      'GraduationCap',
      'NotebookPen',
      'Library',
      'School',
      'Brain',
      'Lightbulb',
      'Pencil',
      'PenLine',
      'Highlighter',
      'ClipboardList',
    ],
  },
  {
    id: 'ai',
    labelKey: 'iconPicker.category.ai',
    icons: [
      'Bot',
      'Sparkles',
      'WandSparkles',
      'Cpu',
      'CircuitBoard',
      'BrainCircuit',
      'MessageSquare',
      'MessagesSquare',
      'ScanSearch',
      'Orbit',
    ],
  },
  {
    id: 'code',
    labelKey: 'iconPicker.category.code',
    icons: [
      'CodeXml',
      'Terminal',
      'Braces',
      'FileCode',
      'GitBranch',
      'Bug',
      'Database',
      'Server',
      'Package',
      'Boxes',
    ],
  },
  {
    id: 'media',
    labelKey: 'iconPicker.category.media',
    icons: [
      'Image',
      'Images',
      'Film',
      'Music',
      'Mic',
      'Camera',
      'Palette',
      'Paintbrush',
      'Shapes',
      'LayoutTemplate',
    ],
  },
  {
    id: 'work',
    labelKey: 'iconPicker.category.work',
    icons: [
      'Briefcase',
      'Calendar',
      'SquareCheck',
      'ListTodo',
      'Target',
      'Flag',
      'Timer',
      'ChartColumn',
      'Presentation',
      'FolderOpen',
      'Files',
      'Link',
    ],
  },
  {
    id: 'fun',
    labelKey: 'iconPicker.category.fun',
    icons: [
      'Rocket',
      'Zap',
      'Star',
      'Heart',
      'Smile',
      'PartyPopper',
      'Gamepad2',
      'Trophy',
      'Gift',
      'Coffee',
    ],
  },
];

export const ICON_COLOR_PRESETS: IconColorPreset[] = [
  { id: 'fg', labelKey: 'iconPicker.color.foreground', value: 'var(--foreground)' },
  { id: 'accent', labelKey: 'iconPicker.color.accent', value: 'var(--accent)' },
  { id: 'blue', labelKey: 'iconPicker.color.blue', value: '#3B82F6' },
  { id: 'violet', labelKey: 'iconPicker.color.violet', value: '#8B5CF6' },
  { id: 'pink', labelKey: 'iconPicker.color.pink', value: '#EC4899' },
  { id: 'orange', labelKey: 'iconPicker.color.orange', value: '#F97316' },
  { id: 'amber', labelKey: 'iconPicker.color.amber', value: '#F59E0B' },
  { id: 'green', labelKey: 'iconPicker.color.green', value: '#22C55E' },
  { id: 'teal', labelKey: 'iconPicker.color.teal', value: '#14B8A6' },
  { id: 'slate', labelKey: 'iconPicker.color.slate', value: '#64748B' },
];

export const ICON_BACKGROUND_PRESETS: IconColorPreset[] = [
  { id: 'none', labelKey: 'iconPicker.bg.none', value: 'transparent' },
  { id: 'soft', labelKey: 'iconPicker.bg.soft', value: 'var(--default)' },
  {
    id: 'accentSoft',
    labelKey: 'iconPicker.bg.accentSoft',
    value: 'var(--accent-soft, var(--default))',
  },
  { id: 'blueSoft', labelKey: 'iconPicker.bg.blueSoft', value: '#DBEAFE' },
  { id: 'violetSoft', labelKey: 'iconPicker.bg.violetSoft', value: '#EDE9FE' },
  { id: 'pinkSoft', labelKey: 'iconPicker.bg.pinkSoft', value: '#FCE7F3' },
  { id: 'orangeSoft', labelKey: 'iconPicker.bg.orangeSoft', value: '#FFEDD5' },
  { id: 'greenSoft', labelKey: 'iconPicker.bg.greenSoft', value: '#DCFCE7' },
  { id: 'tealSoft', labelKey: 'iconPicker.bg.tealSoft', value: '#CCFBF1' },
  { id: 'slateSoft', labelKey: 'iconPicker.bg.slateSoft', value: '#F1F5F9' },
];

export const DEFAULT_ICON_SELECTION = {
  name: 'Sparkles',
  color: ICON_COLOR_PRESETS[1]?.value ?? 'var(--accent)',
  backgroundColor: ICON_BACKGROUND_PRESETS[2]?.value ?? 'var(--default)',
} as const;

const knownIconSet = new Set(LUCIDE_ICON_NAMES);

export function isLucideIconName(name: string): boolean {
  return knownIconSet.has(name);
}

export function filterLucideIconNames(query: string, limit = 120): string[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];
  const matched: string[] = [];
  for (const name of LUCIDE_ICON_NAMES) {
    if (!name.toLowerCase().includes(normalized)) continue;
    matched.push(name);
    if (matched.length >= limit) break;
  }
  return matched;
}
