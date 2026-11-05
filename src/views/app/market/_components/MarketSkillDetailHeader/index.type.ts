import type { CommunitySkillIcon } from '../../_mock/communityMarket.mock';

export interface MarketSkillDetailHeaderProps {
  title: string;
  description?: string;
  icon?: CommunitySkillIcon;
  authorName: string;
  authorAvatarUrl?: string;
  likeCount: number;
  installCount: number;
  enabled: boolean;
  favorited: boolean;
  liked: boolean;
  enableLabel: string;
  enabledLabel: string;
  favoriteLabel: string;
  favoritedLabel: string;
  likeLabel: string;
  likedLabel: string;
  onEnable: () => void;
  onFavorite: () => void;
  onLike: () => void;
}
