import type { IconPickerSelection } from '@/components/base/Input';

import type { CommunitySkillListItem } from '../../_mock/communityMarket.mock';

export interface MarketSkillCardProps {
  item: CommunitySkillListItem;
  tryLabel: string;
  /** 覆盖 item.icon（例如发布页实时预览） */
  icon?: IconPickerSelection | null;
  /** 发布预览等场景：隐藏作者 / 赞 / 安装数 */
  compact?: boolean;
  onOpen: (skillId: string) => void;
  onTry: (skillId: string) => void;
}
