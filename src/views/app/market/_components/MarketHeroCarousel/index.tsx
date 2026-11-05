import { useEffect, useRef, useState } from 'react';

import type { MarketHeroCarouselProps } from './index.type';
import styles from './style.module.scss';

const AUTOPLAY_MS = 5000;

function MarketHeroCarousel({
  items,
  ariaLabel,
  goToSlideLabel,
  onItemActivate,
}: MarketHeroCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = items.length;

  const scrollToIndex = (index: number, behavior: ScrollBehavior = 'smooth') => {
    const track = trackRef.current;
    if (!track || count === 0) return;
    const slide = track.children.item(index) as HTMLElement | null;
    if (!slide) return;
    track.scrollTo({ left: slide.offsetLeft, behavior });
    activeIndexRef.current = index;
    setActiveIndex(index);
  };

  /**
   * @wisepen-manual-effect
   * 执行时机：轮播 slide 数量或 items 变化后，观察轨道内可见比例以同步圆点高亮。
   * 不可替代原因：当前激活页由横向滚动几何决定，无法仅从 props 或状态直接派生。
   * cleanup：disconnect IntersectionObserver。
   */
  useEffect(() => {
    const track = trackRef.current;
    if (!track || count === 0) return;

    const slides = Array.from(track.children) as HTMLElement[];
    const ratios = new Map<Element, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target, entry.intersectionRatio);
        }
        let bestIndex = 0;
        let bestRatio = -1;
        slides.forEach((slide, index) => {
          const ratio = ratios.get(slide) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestIndex = index;
          }
        });
        activeIndexRef.current = bestIndex;
        setActiveIndex(bestIndex);
      },
      { root: track, threshold: [0.4, 0.55, 0.7, 0.85] }
    );

    slides.forEach((slide) => observer.observe(slide));
    return () => observer.disconnect();
  }, [count, items]);

  /**
   * @wisepen-manual-effect
   * 执行时机：多页且未暂停时启动自动轮播；尊重系统 reduced-motion。
   * 不可替代原因：自动翻页依赖定时器副作用，不能由渲染期表达式完成。
   * cleanup：clearInterval。
   */
  useEffect(() => {
    if (count <= 1 || paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      const next = (activeIndexRef.current + 1) % count;
      scrollToIndex(next);
    }, AUTOPLAY_MS);

    return () => window.clearInterval(timer);
    // scrollToIndex closes over latest track/count; timer only needs pause/count.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- intentional stable interval
  }, [count, paused]);

  if (count === 0) return null;

  return (
    <section
      className={styles.root}
      aria-label={ariaLabel}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <div ref={trackRef} className={styles.track} role="list">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            role="listitem"
            className={styles.slide}
            onClick={() => onItemActivate(item)}
          >
            <img className={styles.cover} src={item.coverUrl} alt="" />
            <div className={styles.scrim} aria-hidden="true" />
            <div className={styles.body}>
              <div className={styles.copyTop}>
                {item.eyebrow ? <p className={styles.eyebrow}>{item.eyebrow}</p> : null}
                <h2 className={styles.title}>{item.title}</h2>
              </div>
              {item.subtitle ? <p className={styles.subtitle}>{item.subtitle}</p> : null}
            </div>
          </button>
        ))}
      </div>

      {count > 1 ? (
        <div className={styles.dots} role="tablist" aria-label={ariaLabel}>
          {items.map((item, index) => {
            const selected = index === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-label={goToSlideLabel(index + 1)}
                className={selected ? `${styles.dot} ${styles.dotActive}` : styles.dot}
                onClick={() => scrollToIndex(index)}
              />
            );
          })}
        </div>
      ) : null}
    </section>
  );
}

export default MarketHeroCarousel;
