export interface IconPickerSelection {
  /** Lucide 图标 PascalCase 名，如 `BookOpen` */
  name: string;
  /** 图标描边色 */
  color: string;
  /** 图标槽背景色 */
  backgroundColor: string;
}

export interface IconPickerSelectOptions {
  /** 为 true 时关闭浮层（通常在点选图标后） */
  close?: boolean;
}

export type IconPickerTriggerVariant = 'button' | 'tile';

export interface IconPickerProps {
  label: string;
  disabled?: boolean;
  value?: IconPickerSelection | null;
  /** tile：整格预览，样式对齐 Skill 列表图标槽 */
  triggerVariant?: IconPickerTriggerVariant;
  onSelect(selection: IconPickerSelection, options?: IconPickerSelectOptions): void | Promise<void>;
}

export interface IconPickerContentProps {
  ariaLabel?: string;
  value?: IconPickerSelection | null;
  onSelect(selection: IconPickerSelection, options?: IconPickerSelectOptions): void | Promise<void>;
}

export interface IconColorPreset {
  id: string;
  labelKey: string;
  value: string;
}
