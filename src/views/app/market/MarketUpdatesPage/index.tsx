/**
 * Today's picks archive — App Store–style date rail + horizontal card strips.
 */
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import MarketTodayPickCard from '../_components/MarketTodayPickCard';
import type { CommunityUpdateItem } from '../_mock/communityMarket.mock';
import { listCommunityUpdates } from '../_mock/communityMarket.mock';
import { MARKET_PATH } from '../market.paths';
import page from './style.module.scss';

function activateUpdate(item: CommunityUpdateItem, navigate: ReturnType<typeof useNavigate>) {
  if (item.targetType === 'skill' && item.targetId) {
    navigate(MARKET_PATH.skill(item.targetId));
    return;
  }
  if (item.href) {
    if (item.targetType === 'url') {
      window.open(item.href, '_blank', 'noopener,noreferrer');
      return;
    }
    navigate(item.href);
  }
}

function parseDateParts(dateKey: string, locale: string, isToday: boolean, todayLabel: string) {
  const parsed = new Date(`${dateKey}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return { day: dateKey.slice(-2), weekday: '', monthLabel: dateKey };
  }

  return {
    day: String(parsed.getDate()),
    weekday: isToday ? todayLabel : parsed.toLocaleDateString(locale, { weekday: 'short' }),
    monthLabel: parsed.toLocaleDateString(locale, { month: 'short' }),
  };
}

function MarketUpdatesPage() {
  const { t, i18n } = useTranslation('market');
  const navigate = useNavigate();
  /**
   * @wisepen-manual-memo
   * 为什么：更新流来自 mock 工厂，每次渲染新建数组会让后续分组 memo 失效。
   * 收益：页面生命周期内复用同一份更新列表引用。
   * 失效条件：接入远端刷新或本地写回时，需改为可失效的数据源依赖。
   */
  const items = useMemo(() => listCommunityUpdates(), []);
  /**
   * @wisepen-manual-memo
   * 为什么：今日标记只需在进入页面时固定一次，避免跨午夜重渲染导致分组标签跳动。
   * 收益：同一次停留期间「今天」判断保持稳定。
   * 失效条件：若要求跨日自动刷新标签，需引入定时失效或日期订阅。
   */
  const todayKey = useMemo(() => new Date().toISOString().slice(0, 10), []);

  /**
   * @wisepen-manual-memo
   * 为什么：按发布日分组会新建 Map/数组，放在渲染期会让列表子树频繁重建。
   * 收益：仅在更新列表变化时重建分组结构。
   * 失效条件：排序规则或分组键变更时，需同步更新分组逻辑。
   */
  const groups = useMemo(() => {
    const map = new Map<string, CommunityUpdateItem[]>();
    for (const item of items) {
      const key = item.publishedAt;
      const list = map.get(key) ?? [];
      list.push(item);
      map.set(key, list);
    }
    return Array.from(map.entries());
  }, [items]);

  return (
    <div className={page.page}>
      <header className={page.hero}>
        <p className={page.eyebrow}>{t('page.updates.eyebrow')}</p>
        <h1 className={page.title}>{t('page.updates.title')}</h1>
        <p className={page.subtitle}>{t('page.updates.subtitle')}</p>
      </header>

      {groups.length === 0 ? (
        <div className={page.empty}>
          <p className={page.emptyTitle}>{t('page.updates.empty')}</p>
          <p className={page.emptyHint}>{t('page.updates.emptyHint')}</p>
        </div>
      ) : (
        <div className={page.feed}>
          {groups.map(([dateKey, groupItems]) => {
            const isToday = dateKey === todayKey;
            const parts = parseDateParts(
              dateKey,
              i18n.language,
              isToday,
              t('page.updates.groupToday')
            );

            return (
              <section key={dateKey} className={page.group}>
                <div className={page.dateBlock}>
                  <span className={page.dateDay}>{parts.day}</span>
                  <div className={page.dateMeta}>
                    <span className={page.dateWeekday}>{parts.weekday}</span>
                    {!isToday ? <span className={page.dateMonth}>{parts.monthLabel}</span> : null}
                  </div>
                </div>

                <div className={page.rail}>
                  <ul className={page.railTrack}>
                    {groupItems.map((item) => (
                      <li key={item.id} className={page.railItem}>
                        <MarketTodayPickCard
                          eyebrow={item.eyebrow}
                          title={item.title}
                          description={item.summary}
                          coverUrl={item.coverUrl}
                          onActivate={() => activateUpdate(item, navigate)}
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default MarketUpdatesPage;
