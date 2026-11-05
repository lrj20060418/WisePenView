import type { MarketTodayPickCardProps } from './index.type';
import styles from './style.module.scss';

/** App Store「今日推荐」卡：左文案（标签/标题/简介）+ 右侧圆形封面 */
function MarketTodayPickCard({
  eyebrow,
  title,
  description,
  coverUrl,
  onActivate,
}: MarketTodayPickCardProps) {
  return (
    <button type="button" className={styles.card} onClick={onActivate}>
      <div className={styles.copy}>
        {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
        <h3 className={styles.title}>{title}</h3>
        {description ? <p className={styles.description}>{description}</p> : null}
      </div>
      <span className={styles.media} aria-hidden="true">
        {coverUrl ? (
          <img className={styles.cover} src={coverUrl} alt="" />
        ) : (
          <span className={styles.coverFallback} />
        )}
      </span>
    </button>
  );
}

export default MarketTodayPickCard;
