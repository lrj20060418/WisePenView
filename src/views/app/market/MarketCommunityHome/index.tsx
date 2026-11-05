/**
 * Community market home: title + search/publish -> hero -> picks -> skills.
 */
import { ChevronRight, Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useSearchParams } from 'react-router-dom';

import AppButton from '@/components/base/Button/AppButton';
import { SearchField } from '@/components/base/Input';

import MarketHeroCarousel from '../_components/MarketHeroCarousel';
import MarketSkillCard from '../_components/MarketSkillCard';
import MarketUpdatesBlock from '../_components/MarketUpdatesBlock';
import type { CommunityHeroItem, CommunityUpdateItem } from '../_mock/communityMarket.mock';
import {
  COMMUNITY_HERO_ITEMS,
  COMMUNITY_UPDATE_ITEMS,
  listCommunitySkills,
} from '../_mock/communityMarket.mock';
import { MARKET_PATH } from '../market.paths';
import page from './style.module.scss';

function activateHero(item: CommunityHeroItem, navigate: ReturnType<typeof useNavigate>) {
  if (!item.href) return;
  if (item.href.startsWith('#')) {
    document.getElementById(item.href.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    return;
  }
  if (item.linkKind === 'external') {
    window.open(item.href, '_blank', 'noopener,noreferrer');
    return;
  }
  navigate(item.href);
}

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

function MarketCommunityHome() {
  const { t } = useTranslation('market');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const [searchValue, setSearchValue] = useState(query);

  /**
   * @wisepen-manual-memo
   * 为什么：首页精选列表按 URL 搜索词过滤，避免每次渲染都重新扫 mock 列表。
   * 收益：仅在 query 变化时重建过滤结果，减少无关重渲染成本。
   * 失效条件：过滤依赖项扩展到分类/排序等字段时，需同步更新依赖数组。
   */
  const skills = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return listCommunitySkills();
    return listCommunitySkills().filter((item) => {
      const haystack =
        `${item.title} ${item.skillName ?? ''} ${item.description} ${item.authorName}`.toLowerCase();
      return haystack.includes(normalized);
    });
  }, [query]);

  const submitSearch = () => {
    const next = searchValue.trim();
    navigate({
      pathname: MARKET_PATH.skills,
      search: next ? `?q=${encodeURIComponent(next)}` : '',
    });
  };

  const openSkill = (skillId: string) => navigate(MARKET_PATH.skill(skillId));

  return (
    <div className={page.page}>
      <header className={page.pageHeader}>
        <h1 className={page.pageTitle}>{t('page.community.homeTitle')}</h1>
        <div className={page.pageActions}>
          <div className={page.search}>
            <SearchField
              value={searchValue}
              onChange={setSearchValue}
              aria-label={t('page.community.searchAria')}
              onKeyDown={(event) => {
                if (event.key === 'Enter') submitSearch();
              }}
            >
              <SearchField.Group>
                <SearchField.SearchIcon />
                <SearchField.Input placeholder={t('page.community.searchPlaceholder')} />
                <SearchField.ClearButton />
              </SearchField.Group>
            </SearchField>
          </div>
          <AppButton
            variant="primary"
            size="sm"
            className={page.publish}
            onPress={() => navigate(MARKET_PATH.skillPublish)}
          >
            <Plus size={14} aria-hidden="true" />
            {t('page.community.publish')}
          </AppButton>
        </div>
      </header>

      <MarketHeroCarousel
        items={COMMUNITY_HERO_ITEMS}
        ariaLabel={t('page.community.heroAria')}
        goToSlideLabel={(index) => t('page.community.heroDot', { index })}
        onItemActivate={(item) => activateHero(item, navigate)}
      />

      <MarketUpdatesBlock
        title={t('page.community.updatesTitle')}
        items={COMMUNITY_UPDATE_ITEMS.slice(0, 3)}
        onTitleClick={() => navigate(MARKET_PATH.updates)}
        onItemActivate={(item) => activateUpdate(item, navigate)}
      />

      <section className={page.section} id="skills">
        <header className={page.sectionHeader}>
          <button
            type="button"
            className={page.sectionLink}
            onClick={() => navigate(MARKET_PATH.skills)}
          >
            <span className={page.sectionTitle}>{t('page.community.skillSectionTitle')}</span>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </header>
        {skills.length === 0 ? (
          <div className={page.empty}>
            <p className={page.emptyTitle}>{t('page.community.skillEmpty')}</p>
            <p className={page.emptyHint}>{t('page.community.skillEmptyHint')}</p>
          </div>
        ) : (
          <div className={page.skillGrid}>
            {skills.map((item) => (
              <MarketSkillCard
                key={item.skillId}
                item={item}
                tryLabel={t('page.community.tryInApp')}
                onOpen={openSkill}
                onTry={openSkill}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default MarketCommunityHome;
