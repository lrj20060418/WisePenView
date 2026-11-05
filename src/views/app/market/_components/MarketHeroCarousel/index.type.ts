import type { CommunityHeroItem } from '../../_mock/communityMarket.mock';

export interface MarketHeroCarouselProps {
  items: CommunityHeroItem[];
  ariaLabel: string;
  /** 圆点无障碍文案，参数为从 1 开始的序号 */
  goToSlideLabel: (index: number) => string;
  onItemActivate: (item: CommunityHeroItem) => void;
}
