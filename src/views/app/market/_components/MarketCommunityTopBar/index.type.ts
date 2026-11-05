import type { AppBreadcrumbItem } from '@/components/base/AppBreadcrumb';

export interface MarketCommunityTopBarProps {
  /** 顶栏主标题（如「集市」） */
  title: string;
  /** 面包屑放在顶栏上方；首页可为空 */
  breadcrumbItems?: AppBreadcrumbItem[];
  breadcrumbAriaLabel?: string;
  /** 仅主页展示发布；子页隐藏 */
  showPublish?: boolean;
  publishLabel: string;
  searchPlaceholder: string;
  searchAriaLabel: string;
  searchValue: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
  onPublish: () => void;
}
