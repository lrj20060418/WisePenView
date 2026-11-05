import { Heart, Users } from 'lucide-react';
import { createElement } from 'react';

import AppButton from '@/components/base/Button/AppButton';
import { resolveLucideIcon } from '@/components/base/Input';
import EntryIcon from '@/components/business/Icons/EntryIcon';
import { formatReadCount } from '@/utils/format/formatNumber';

import type { MarketSkillCardProps } from './index.type';
import styles from './style.module.scss';

function MarketSkillCard({
  item,
  tryLabel,
  icon,
  compact = false,
  onOpen,
  onTry,
}: MarketSkillCardProps) {
  const initial = item.authorName.trim().charAt(0) || '?';
  const resolvedIcon = icon ?? item.icon ?? null;
  const LucideIcon = resolvedIcon ? resolveLucideIcon(resolvedIcon.name) : undefined;
  const displayTitle = item.title;
  const iconColor = resolvedIcon?.color;
  const iconBackground =
    resolvedIcon?.backgroundColor && resolvedIcon.backgroundColor !== 'transparent'
      ? resolvedIcon.backgroundColor
      : undefined;

  return (
    <article className={styles.card}>
      <button type="button" className={styles.main} onClick={() => onOpen(item.skillId)}>
        <div className={styles.head}>
          <span
            className={styles.iconSlot}
            aria-hidden="true"
            style={
              iconColor || iconBackground
                ? { background: iconBackground, color: iconColor }
                : undefined
            }
          >
            {LucideIcon ? (
              createElement(LucideIcon, { size: 22, strokeWidth: 1.75, 'aria-hidden': true })
            ) : (
              <EntryIcon entryType="resource" resourceIconType="skill" size={22} />
            )}
          </span>
          <div className={styles.headText}>
            <h3 className={styles.title}>{displayTitle}</h3>
            {compact ? null : (
              <div className={styles.meta}>
                <span className={styles.avatar} aria-hidden="true">
                  {item.authorAvatarUrl ? (
                    <img className={styles.avatarImg} src={item.authorAvatarUrl} alt="" />
                  ) : (
                    initial
                  )}
                </span>
                <span className={styles.authorName}>{item.authorName}</span>
                <span className={styles.stat}>
                  <Heart size={12} aria-hidden="true" />
                  {formatReadCount(item.likeCount)}
                </span>
                <span className={styles.stat}>
                  <Users size={12} aria-hidden="true" />
                  {formatReadCount(item.installCount)}
                </span>
              </div>
            )}
          </div>
        </div>
        <p className={styles.description}>{item.description}</p>
      </button>
      <AppButton
        className={styles.tryButton}
        variant="secondary"
        size="sm"
        onPress={() => onTry(item.skillId)}
      >
        {tryLabel}
      </AppButton>
    </article>
  );
}

export default MarketSkillCard;
