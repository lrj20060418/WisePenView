import type { CommunityUpdateItem } from '../../_mock/communityMarket.mock';

export interface MarketUpdatesBlockProps {
  title: string;
  /** 点击标题时跳转（可选） */
  onTitleClick?: () => void;
  /** @deprecated 保留兼容；卡内直接展示作者名 */
  authorByPrefix?: string;
  items: CommunityUpdateItem[];
  onItemActivate: (item: CommunityUpdateItem) => void;
}
