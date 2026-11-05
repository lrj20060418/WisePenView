/**
 * Skill 集市子页：壳层顶栏由 MarketRoute 提供? * 本页保留大标?/ 分类芯片 / 排序 / 两列列表? */
import { Label, ListBox } from '@heroui/react';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useSearchParams } from 'react-router-dom';

import { Select } from '@/components/base/Input';

import MarketSkillCard from '../_components/MarketSkillCard';
import {
  COMMUNITY_SKILL_CATEGORIES,
  type CommunitySkillCategoryId,
  type CommunitySkillListItem,
  listCommunitySkills,
} from '../_mock/communityMarket.mock';
import { MARKET_PATH } from '../market.paths';
import page from './style.module.scss';

type SortKey = 'popular' | 'recent' | 'likes';

function sortSkills(items: CommunitySkillListItem[], sort: SortKey): CommunitySkillListItem[] {
  const next = [...items];
  if (sort === 'likes') {
    next.sort((a, b) => b.likeCount - a.likeCount);
    return next;
  }
  if (sort === 'recent') {
    next.sort((a, b) => (b.updatedAt ?? '').localeCompare(a.updatedAt ?? ''));
    return next;
  }
  next.sort((a, b) => b.installCount - a.installCount || b.likeCount - a.likeCount);
  return next;
}

function MarketSkillMarketplacePage() {
  const { t } = useTranslation('market');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const [categoryId, setCategoryId] = useState<CommunitySkillCategoryId | null>(null);
  const [sort, setSort] = useState<SortKey>('popular');

  /**
   * @wisepen-manual-memo
   * 为什么：市场列表需按分类、关键词与排序组合过滤，直接在渲染期计算会重复扫全量 mock。
   * 收益：仅在筛选条件变化时重建列表，避免无关交互触发重排。
   * 失效条件：数据源从 mock 切到远端分页时，应改为服务端筛选而非本地 memo。
   */
  const skills = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = listCommunitySkills().filter((item) => {
      if (categoryId && item.categoryId !== categoryId) return false;
      if (!normalized) return true;
      const haystack =
        `${item.title} ${item.skillName ?? ''} ${item.description} ${item.authorName}`.toLowerCase();
      return haystack.includes(normalized);
    });
    return sortSkills(filtered, sort);
  }, [categoryId, query, sort]);

  const openSkill = (skillId: string) => navigate(MARKET_PATH.skill(skillId));

  return (
    <div className={page.page}>
      <h1 className={page.title}>{t('page.skillMarketplace.title')}</h1>

      <div className={page.toolbar}>
        <div
          className={page.chips}
          role="list"
          aria-label={t('page.skillMarketplace.categoriesAria')}
        >
          <button
            type="button"
            role="listitem"
            aria-pressed={categoryId === null}
            className={categoryId === null ? `${page.chip} ${page.chipActive}` : page.chip}
            onClick={() => setCategoryId(null)}
          >
            {t('page.skillMarketplace.categoryAll')}
          </button>
          {COMMUNITY_SKILL_CATEGORIES.map((category) => {
            const active = categoryId === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="listitem"
                aria-pressed={active}
                className={active ? `${page.chip} ${page.chipActive}` : page.chip}
                onClick={() => setCategoryId(active ? null : category.id)}
              >
                {t(category.labelKey)}
              </button>
            );
          })}
        </div>

        <div className={page.sortWrap}>
          <span className={page.sortPrefix}>{t('page.skillMarketplace.sortPrefix')}</span>
          <Select
            aria-label={t('page.skillMarketplace.sortAria')}
            value={sort}
            onChange={(value) => {
              if (value === 'popular' || value === 'recent' || value === 'likes') setSort(value);
            }}
          >
            <Select.Trigger className={page.sortTrigger}>
              <Select.Value />
              <Select.Indicator />
            </Select.Trigger>
            <Select.Popover>
              <ListBox>
                <ListBox.Item id="popular" textValue={t('page.skillMarketplace.sortPopular')}>
                  <Label>{t('page.skillMarketplace.sortPopular')}</Label>
                </ListBox.Item>
                <ListBox.Item id="recent" textValue={t('page.skillMarketplace.sortRecent')}>
                  <Label>{t('page.skillMarketplace.sortRecent')}</Label>
                </ListBox.Item>
                <ListBox.Item id="likes" textValue={t('page.skillMarketplace.sortLikes')}>
                  <Label>{t('page.skillMarketplace.sortLikes')}</Label>
                </ListBox.Item>
              </ListBox>
            </Select.Popover>
          </Select>
        </div>
      </div>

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
    </div>
  );
}

export default MarketSkillMarketplacePage;
