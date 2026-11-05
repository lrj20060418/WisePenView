/**
 * Skill detail header: same stack as MarketSkillCard (icon+title+meta, then description).
 */
import { Bookmark, Heart, Users } from 'lucide-react';
import { createElement } from 'react';

import AppButton from '@/components/base/Button/AppButton';
import AppIconButton from '@/components/base/Button/AppIconButton';
import { resolveLucideIcon } from '@/components/base/Input';
import EntryIcon from '@/components/business/Icons/EntryIcon';
import { formatReadCount } from '@/utils/format/formatNumber';

import type { MarketSkillDetailHeaderProps } from './index.type';
import styles from './style.module.scss';

function MarketSkillDetailHeader({
  title,
  description,
  icon,
  authorName,
  authorAvatarUrl,
  likeCount,
  installCount,
  enabled,
  favorited,
  liked,
  enableLabel,
  enabledLabel,
  favoriteLabel,
  favoritedLabel,
  likeLabel,
  likedLabel,
  onEnable,
  onFavorite,
  onLike,
}: MarketSkillDetailHeaderProps) {
  const initial = authorName.trim().charAt(0) || '?';
  const LucideIcon = icon ? resolveLucideIcon(icon.name) : undefined;
  const iconColor = icon?.color;
  const iconBackground =
    icon?.backgroundColor && icon.backgroundColor !== 'transparent'
      ? icon.backgroundColor
      : undefined;

  return (
    <header className={styles.wrap}>
      <div className={styles.main}>
        <div className={styles.body}>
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
                createElement(LucideIcon, { size: 28, strokeWidth: 1.75, 'aria-hidden': true })
              ) : (
                <EntryIcon entryType="resource" resourceIconType="skill" size={28} />
              )}
            </span>

            <div className={styles.headText}>
              <h1 className={styles.title}>{title}</h1>
              <div className={styles.meta}>
                {authorAvatarUrl ? (
                  <img className={styles.avatar} src={authorAvatarUrl} alt="" />
                ) : (
                  <span className={styles.avatar} aria-hidden="true">
                    {initial}
                  </span>
                )}
                <span className={styles.authorName}>{authorName}</span>
                <span className={styles.stat}>
                  <Heart size={12} aria-hidden="true" />
                  {formatReadCount(likeCount)}
                </span>
                <span className={styles.stat}>
                  <Users size={12} aria-hidden="true" />
                  {formatReadCount(installCount)}
                </span>
              </div>
            </div>
          </div>

          {description ? <p className={styles.description}>{description}</p> : null}
        </div>

        <div className={styles.actions}>
          <AppButton
            variant={enabled ? 'secondary' : 'primary'}
            className={styles.enable}
            onPress={onEnable}
          >
            {enabled ? enabledLabel : enableLabel}
          </AppButton>
          <AppIconButton
            icon={
              <Bookmark
                size={18}
                strokeWidth={1.75}
                fill={favorited ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
            }
            label={favorited ? favoritedLabel : favoriteLabel}
            size="md"
            variant="ghost"
            isActive={favorited}
            tooltip={{ content: favorited ? favoritedLabel : favoriteLabel }}
            onPress={onFavorite}
          />
          <AppIconButton
            icon={
              <Heart
                size={18}
                strokeWidth={1.75}
                fill={liked ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
            }
            label={liked ? likedLabel : likeLabel}
            size="md"
            variant="ghost"
            isActive={liked}
            className={liked ? styles.liked : undefined}
            tooltip={{ content: liked ? likedLabel : likeLabel }}
            onPress={onLike}
          />
        </div>
      </div>
    </header>
  );
}

export default MarketSkillDetailHeader;
