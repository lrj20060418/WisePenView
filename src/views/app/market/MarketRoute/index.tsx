/**
 * Community market shell:
 * home has no top bar; skills/detail/publish keep breadcrumb bar + scroll.
 */
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Outlet, useLocation, useNavigate, useSearchParams } from 'react-router-dom';

import type { AppBreadcrumbItem } from '@/components/base/AppBreadcrumb';

import MarketCommunityTopBar from '../_components/MarketCommunityTopBar';
import { getCommunitySkillDetail } from '../_mock/communityMarket.mock';
import { MARKET_PATH } from '../market.paths';
import layout from './style.module.scss';

function MarketRouteInner() {
  const { t } = useTranslation('market');
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const skillIdMatch = pathname.match(/^\/market\/skills\/([^/]+)$/);
  const skillId = skillIdMatch && skillIdMatch[1] !== 'publish' ? skillIdMatch[1] : undefined;
  const isHome = pathname === MARKET_PATH.root;
  const urlKeyword = searchParams.get('q') ?? '';
  const [draftState, setDraftState] = useState({ key: urlKeyword, value: urlKeyword });
  const draftKeyword = draftState.key === urlKeyword ? draftState.value : urlKeyword;

  /**
   * @wisepen-manual-memo
   * 为什么：面包屑数组作为布局 props 下发，每次渲染新建会触发无意义更新。
   * 收益：路由与文案不变时复用同一份面包屑引用。
   * 失效条件：新增社区子路由或面包屑结构变化时，需同步调整构建逻辑与依赖。
   */
  const communityBreadcrumbs = useMemo((): AppBreadcrumbItem[] => {
    if (isHome) return [];

    const crumbs: AppBreadcrumbItem[] = [
      {
        key: 'market',
        label: t('page.skillMarketplace.crumbCommunity'),
        to: MARKET_PATH.root,
      },
    ];

    if (pathname === MARKET_PATH.updates) {
      crumbs.push({
        key: 'updates',
        label: t('page.updates.title'),
        current: true,
      });
      return crumbs;
    }

    if (pathname === MARKET_PATH.skills) {
      crumbs.push({
        key: 'skills',
        label: t('page.skillMarketplace.title'),
        current: true,
      });
      return crumbs;
    }

    crumbs.push({
      key: 'skills',
      label: t('page.skillMarketplace.title'),
      to: MARKET_PATH.skills,
    });

    if (pathname === MARKET_PATH.skillPublish) {
      crumbs.push({
        key: 'publish',
        label: t('page.skillPublish.title'),
        current: true,
      });
      return crumbs;
    }

    if (skillId) {
      const detail = getCommunitySkillDetail(skillId);
      crumbs.push({
        key: skillId,
        label: detail?.title || skillId,
        current: true,
      });
    }

    return crumbs;
  }, [isHome, pathname, skillId, t]);

  const handleCommunitySearch = () => {
    const next = draftKeyword.trim();
    navigate({
      pathname: MARKET_PATH.skills,
      search: next ? `?q=${encodeURIComponent(next)}` : '',
    });
  };

  return (
    <div className={layout.shell}>
      {!isHome ? (
        <MarketCommunityTopBar
          title={t('page.community.homeTitle')}
          breadcrumbItems={communityBreadcrumbs}
          breadcrumbAriaLabel={t('page.skillMarketplace.breadcrumbAria')}
          showPublish={false}
          publishLabel={t('page.community.publish')}
          searchPlaceholder={t('page.community.searchPlaceholder')}
          searchAriaLabel={t('page.community.searchAria')}
          searchValue={draftKeyword}
          onSearchChange={(value) => setDraftState({ key: urlKeyword, value })}
          onSearchSubmit={handleCommunitySearch}
          onPublish={() => navigate(MARKET_PATH.skillPublish)}
        />
      ) : null}
      <div className={layout.shellScroll}>
        <div
          className={
            isHome
              ? `${layout.shellScrollInner} ${layout.shellScrollInnerHome}`
              : layout.shellScrollInner
          }
        >
          <Outlet />
        </div>
      </div>
    </div>
  );
}

function MarketRoute() {
  return <MarketRouteInner />;
}

export default MarketRoute;
