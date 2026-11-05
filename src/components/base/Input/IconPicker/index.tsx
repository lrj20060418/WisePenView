import { useMemoizedFn } from 'ahooks';
import { Shapes } from 'lucide-react';
import { createElement, useState } from 'react';
import { useTranslation } from 'react-i18next';

import AppPopover from '@/components/base/AppPopover';
import AppIconButton from '@/components/base/Button/AppIconButton';
import Input from '@/components/base/Input/Input';

import {
  DEFAULT_ICON_SELECTION,
  filterLucideIconNames,
  ICON_BACKGROUND_PRESETS,
  ICON_COLOR_PRESETS,
  ICON_PICKER_CATEGORIES,
} from './iconCatalog';
import type {
  IconColorPreset,
  IconPickerContentProps,
  IconPickerProps,
  IconPickerSelection,
} from './index.type';
import { resolveLucideIcon } from './resolveLucideIcon';
import styles from './style.module.scss';

function buildSelection(
  partial: Partial<IconPickerSelection>,
  fallback?: IconPickerSelection | null
): IconPickerSelection {
  return {
    name: partial.name ?? fallback?.name ?? DEFAULT_ICON_SELECTION.name,
    color: partial.color ?? fallback?.color ?? DEFAULT_ICON_SELECTION.color,
    backgroundColor:
      partial.backgroundColor ??
      fallback?.backgroundColor ??
      DEFAULT_ICON_SELECTION.backgroundColor,
  };
}

function renderLucideIcon(name: string | undefined, size: number) {
  const Icon = resolveLucideIcon(name) ?? Shapes;
  return createElement(Icon, { size, 'aria-hidden': true });
}

function ColorSwatches({
  presets,
  value,
  ariaLabel,
  onPick,
}: {
  presets: IconColorPreset[];
  value: string;
  ariaLabel: string;
  onPick: (next: string) => void;
}) {
  const { t } = useTranslation('common');

  return (
    <div className={styles.swatchRow} role="listbox" aria-label={ariaLabel}>
      {presets.map((preset) => {
        const selected = preset.value === value;
        const transparent = preset.value === 'transparent';
        return (
          <button
            key={preset.id}
            type="button"
            role="option"
            aria-selected={selected}
            aria-label={t(preset.labelKey)}
            className={[
              styles.swatch,
              selected ? styles.swatchActive : '',
              transparent ? styles.swatchTransparent : '',
            ]
              .filter(Boolean)
              .join(' ')}
            style={transparent ? undefined : { background: preset.value }}
            onClick={() => onPick(preset.value)}
          />
        );
      })}
    </div>
  );
}

export function IconPickerContent({ ariaLabel, value, onSelect }: IconPickerContentProps) {
  const { t } = useTranslation('common');
  const [query, setQuery] = useState('');
  const [categoryId, setCategoryId] = useState(ICON_PICKER_CATEGORIES[0]?.id ?? 'learning');
  const [draft, setDraft] = useState<IconPickerSelection>(() => buildSelection({}, value));

  const activeCategory = ICON_PICKER_CATEGORIES.find((item) => item.id === categoryId);
  const trimmedQuery = query.trim();
  const visibleIcons = trimmedQuery
    ? filterLucideIconNames(trimmedQuery)
    : (activeCategory?.icons ?? []);

  const commit = useMemoizedFn((next: IconPickerSelection, close = false) => {
    setDraft(next);
    void onSelect(next, { close });
  });

  const pickIcon = useMemoizedFn((name: string) => {
    // 选图标后保持面板打开，便于继续调色 / 换背景；点外侧再关闭
    commit(buildSelection({ name }, draft), false);
  });

  return (
    <div className={styles.host} aria-label={ariaLabel ?? t('iconPicker.pickerAria')}>
      <div className={styles.previewRow}>
        <span
          className={styles.previewSlot}
          style={{ background: draft.backgroundColor, color: draft.color }}
        >
          {renderLucideIcon(draft.name, 22)}
        </span>
        <div className={styles.previewMeta}>
          <p className={styles.previewName}>{draft.name}</p>
          <p className={styles.previewHint}>{t('iconPicker.previewHint')}</p>
        </div>
      </div>

      <Input
        className={styles.search}
        value={query}
        placeholder={t('iconPicker.searchPlaceholder')}
        aria-label={t('iconPicker.searchPlaceholder')}
        onChange={(event) => setQuery(event.target.value)}
      />

      <p className={styles.sectionLabel}>{t('iconPicker.colorLabel')}</p>
      <ColorSwatches
        presets={ICON_COLOR_PRESETS}
        value={draft.color}
        ariaLabel={t('iconPicker.colorLabel')}
        onPick={(color) => commit(buildSelection({ color }, draft))}
      />

      <p className={styles.sectionLabel}>{t('iconPicker.backgroundLabel')}</p>
      <ColorSwatches
        presets={ICON_BACKGROUND_PRESETS}
        value={draft.backgroundColor}
        ariaLabel={t('iconPicker.backgroundLabel')}
        onPick={(backgroundColor) => commit(buildSelection({ backgroundColor }, draft))}
      />

      {!trimmedQuery ? (
        <div
          className={styles.categoryTabs}
          role="tablist"
          aria-label={t('iconPicker.categoriesAria')}
        >
          {ICON_PICKER_CATEGORIES.map((category) => {
            const selected = category.id === categoryId;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selected}
                className={
                  selected
                    ? `${styles.categoryTab} ${styles.categoryTabActive}`
                    : styles.categoryTab
                }
                onClick={() => setCategoryId(category.id)}
              >
                {t(category.labelKey)}
              </button>
            );
          })}
        </div>
      ) : null}

      <div className={styles.gridScroll}>
        {visibleIcons.length === 0 ? (
          <p className={styles.empty}>{t('iconPicker.empty')}</p>
        ) : (
          <div className={styles.grid} role="listbox" aria-label={t('iconPicker.gridAria')}>
            {visibleIcons.map((name) => {
              const selected = name === draft.name;
              return (
                <button
                  key={name}
                  type="button"
                  role="option"
                  title={name}
                  aria-label={name}
                  aria-selected={selected}
                  className={
                    selected ? `${styles.iconCell} ${styles.iconCellActive}` : styles.iconCell
                  }
                  onClick={() => pickIcon(name)}
                >
                  {renderLucideIcon(name, 18)}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function IconPicker({
  label,
  disabled,
  value,
  triggerVariant = 'button',
  onSelect,
}: IconPickerProps) {
  const [open, setOpen] = useState(false);
  const tileBackground =
    value?.backgroundColor && value.backgroundColor !== 'transparent'
      ? value.backgroundColor
      : undefined;
  const tileColor = value?.color;
  const buttonProps = {
    icon: (
      <span
        className={styles.triggerPreview}
        style={{
          color: value?.color ?? 'currentColor',
          background: value?.backgroundColor ?? 'transparent',
        }}
      >
        {renderLucideIcon(value?.name, 15)}
      </span>
    ),
    label,
    size: 'sm' as const,
    className: styles.iconButton,
  };

  if (disabled) {
    if (open) setOpen(false);
    if (triggerVariant === 'tile') {
      return (
        <button
          type="button"
          className={styles.triggerTile}
          style={
            tileBackground || tileColor
              ? { background: tileBackground, color: tileColor }
              : undefined
          }
          aria-label={label}
          disabled
        >
          {renderLucideIcon(value?.name, 28)}
        </button>
      );
    }
    return <AppIconButton {...buttonProps} isDisabled />;
  }

  return (
    <AppPopover isOpen={open} onOpenChange={setOpen} deferContent={false}>
      <AppPopover.Trigger<'button'>
        render={(triggerProps) =>
          triggerVariant === 'tile' ? (
            <button
              type="button"
              {...triggerProps}
              className={styles.triggerTile}
              style={
                tileBackground || tileColor
                  ? { background: tileBackground, color: tileColor }
                  : undefined
              }
              aria-label={label}
            >
              {renderLucideIcon(value?.name, 28)}
            </button>
          ) : (
            <AppIconButton {...triggerProps} {...buttonProps} />
          )
        }
      />
      <AppPopover.Content
        placement="bottom end"
        bodyPadding="none"
        className={styles.popoverPlain}
        classNames={{ body: styles.popoverPlainBody }}
      >
        <IconPickerContent
          key={open ? 'open' : 'closed'}
          value={value}
          onSelect={(selection, options) => {
            if (options?.close) setOpen(false);
            return onSelect(selection, options);
          }}
        />
      </AppPopover.Content>
    </AppPopover>
  );
}

export type { IconPickerContentProps, IconPickerProps, IconPickerSelection };
export default IconPicker;
