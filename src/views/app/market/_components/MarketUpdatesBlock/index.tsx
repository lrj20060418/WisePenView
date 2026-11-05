/**
 * Home ?????? strip: title link + App Store?style pick cards.
 */
import { ChevronRight } from 'lucide-react';

import MarketTodayPickCard from '../MarketTodayPickCard';
import type { MarketUpdatesBlockProps } from './index.type';
import styles from './style.module.scss';

function MarketUpdatesBlock({
  title,
  onTitleClick,
  items,
  onItemActivate,
}: MarketUpdatesBlockProps) {
  if (items.length === 0) return null;

  return (
    <section className={styles.section}>
      <header className={styles.header}>
        {onTitleClick ? (
          <button type="button" className={styles.titleLink} onClick={onTitleClick}>
            <h2 className={styles.title}>{title}</h2>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        ) : (
          <h2 className={styles.title}>{title}</h2>
        )}
      </header>

      <ul className={styles.grid}>
        {items.map((item) => (
          <li key={item.id} className={styles.item}>
            <MarketTodayPickCard
              eyebrow={item.eyebrow}
              title={item.title}
              description={item.summary}
              coverUrl={item.coverUrl}
              onActivate={() => onItemActivate(item)}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default MarketUpdatesBlock;
