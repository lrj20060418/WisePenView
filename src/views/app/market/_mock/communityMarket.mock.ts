/** Community 集市首页 / Skill 详情的 view 层 mock（v1，不接真实 API） */

import type { IconPickerSelection } from '@/components/base/Input';
import { DEFAULT_ICON_SELECTION } from '@/components/base/Input/IconPicker/iconCatalog';

/** Skill 左侧图标：与 IconPicker 选择结果同构，随 Skill 一并存/读 */
export type CommunitySkillIcon = IconPickerSelection;

export interface CommunityHeroItem {
  id: string;
  /** 左上角小标签，如「今日精选」 */
  eyebrow?: string;
  title: string;
  subtitle?: string;
  coverUrl: string;
  ctaLabel?: string;
  href?: string;
  linkKind: 'internal' | 'external';
}

export interface CommunityUpdateItem {
  id: string;
  /** App Store 风卡片左上角标签，如「编辑推荐」 */
  eyebrow?: string;
  title: string;
  authorName: string;
  likeCount: number;
  installCount: number;
  summary?: string;
  publishedAt: string;
  coverUrl?: string;
  icon?: CommunitySkillIcon;
  targetType: 'skill' | 'url' | 'route';
  targetId?: string;
  href?: string;
}

/** Skills 集市分类（对齐 Figma Community 分类芯片） */
export type CommunitySkillCategoryId =
  'research' | 'generation' | 'brand' | 'design-systems' | 'critique' | 'workflows';

export interface CommunitySkillCategory {
  id: CommunitySkillCategoryId;
  labelKey: string;
}

export const COMMUNITY_SKILL_CATEGORIES: CommunitySkillCategory[] = [
  { id: 'research', labelKey: 'page.skillMarketplace.category.research' },
  { id: 'generation', labelKey: 'page.skillMarketplace.category.generation' },
  { id: 'brand', labelKey: 'page.skillMarketplace.category.brand' },
  { id: 'design-systems', labelKey: 'page.skillMarketplace.category.designSystems' },
  { id: 'critique', labelKey: 'page.skillMarketplace.category.critique' },
  { id: 'workflows', labelKey: 'page.skillMarketplace.category.workflows' },
];

export interface CommunitySkillListItem {
  skillId: string;
  title: string;
  skillName?: string;
  description: string;
  authorId: string;
  authorName: string;
  authorAvatarUrl?: string;
  likeCount: number;
  /** 启用/安装次数（Community 卡右侧用量指标） */
  installCount: number;
  /** Lucide 图标 + 颜色；列表卡左侧渲染 */
  icon?: CommunitySkillIcon;
  categoryId?: CommunitySkillCategoryId;
  liked?: boolean;
  favorited?: boolean;
  enabled?: boolean;
  coverUrl?: string;
  updatedAt?: string;
}

/** 发布时从云盘挂载的附件（mock） */
export interface CommunityDriveAttachment {
  resourceId: string;
  resourceName: string;
  resourceType?: string;
}

export interface CommunitySkillPublishInput {
  title: string;
  /** Optional machine-readable slug; omitted for display-name-only publishes. */
  skillName?: string;
  description: string;
  readmeMarkdown: string;
  scopeType: 'PERSONAL' | 'GROUP';
  icon: CommunitySkillIcon;
  categoryId?: CommunitySkillCategoryId;
  authorId?: string;
  authorName?: string;
  authorAvatarUrl?: string;
  attachments?: CommunityDriveAttachment[];
}

export interface CommunitySkillComment {
  id: string;
  authorId?: string;
  authorName: string;
  authorAvatarUrl?: string;
  content: string;
  createdAt: string;
  likeCount?: number;
  /** Local optimistic like state (mock / session). */
  liked?: boolean;
  /** Parent root comment id when this is a reply. */
  replyToId?: string;
  replyToName?: string;
  deleted?: boolean;
}

export interface CommunitySkillDetail extends CommunitySkillListItem {
  readmeMarkdown: string;
  version: string;
  scopeType: 'PERSONAL' | 'GROUP';
  fileCount: number;
  links: { label: string; href: string }[];
  comments: CommunitySkillComment[];
  attachments?: CommunityDriveAttachment[];
}

export const COMMUNITY_HERO_ITEMS: CommunityHeroItem[] = [
  {
    id: 'hero-1',
    eyebrow: '今日精选',
    title: 'WisePen 上新',
    subtitle: '精选 Skill 与学习工作流，一键启用',
    coverUrl: '/market-covers/hero-skills.svg',
    ctaLabel: '浏览 Skill',
    href: '/market/skills',
    linkKind: 'internal',
  },
  {
    id: 'hero-2',
    eyebrow: '编辑推荐',
    title: '笔记写作助手',
    subtitle: '结构化提纲、引用与复习清单',
    coverUrl: '/market-covers/hero-note.svg',
    ctaLabel: '查看详情',
    href: '/market/skills/skill-note-writer',
    linkKind: 'internal',
  },
  {
    id: 'hero-3',
    eyebrow: '学习资源',
    title: '课程资料整理',
    subtitle: '把讲义与作业收进统一工作区',
    coverUrl: '/market-covers/hero-course.svg',
    ctaLabel: '了解更多',
    href: '/market/skills/skill-course-pack',
    linkKind: 'internal',
  },
];

function daysAgoIso(days: number): string {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() - days);
  return date.toISOString().slice(0, 10);
}

export const COMMUNITY_UPDATE_ITEMS: CommunityUpdateItem[] = [
  {
    id: 'upd-1',
    eyebrow: '编辑推荐',
    title: '面试问答助手',
    authorName: '清遥',
    likeCount: 86,
    installCount: 654,
    summary: '开场、追问与伦理检查，帮你稳住关键场面。',
    publishedAt: daysAgoIso(0),
    coverUrl: '/market-covers/saas/preview-note.png',
    icon: {
      name: 'MessageSquare',
      color: '#3B82F6',
      backgroundColor: 'transparent',
    },
    targetType: 'skill',
    targetId: 'skill-interview-qa',
  },
  {
    id: 'upd-1b',
    eyebrow: '今日精选',
    title: '算法陪练教练',
    authorName: '启航',
    likeCount: 204,
    installCount: 2100,
    summary: '专题练习与错题回顾，一步步把思路理清。',
    publishedAt: daysAgoIso(0),
    coverUrl: '/market-covers/saas/preview-cards.png',
    icon: {
      name: 'BrainCircuit',
      color: '#8B5CF6',
      backgroundColor: 'transparent',
    },
    targetType: 'skill',
    targetId: 'skill-algo-coach',
  },
  {
    id: 'upd-1c',
    eyebrow: '学习资源',
    title: '笔记写作助手',
    authorName: '林知夏',
    likeCount: 128,
    installCount: 1320,
    summary: '结构化提纲与复习清单，快速起草课程笔记。',
    publishedAt: daysAgoIso(0),
    coverUrl: '/market-covers/saas/preview-outline.png',
    icon: {
      name: 'NotebookPen',
      color: 'var(--accent)',
      backgroundColor: 'transparent',
    },
    targetType: 'skill',
    targetId: 'skill-note-writer',
  },
  {
    id: 'upd-2',
    eyebrow: '上周精选',
    title: '课程资料整理',
    authorName: '周予安',
    likeCount: 96,
    installCount: 880,
    summary: '把讲义、作业与参考资料收进统一工作区。',
    publishedAt: daysAgoIso(2),
    coverUrl: '/market-covers/saas/preview-note.png',
    targetType: 'skill',
    targetId: 'skill-course-pack',
  },
  {
    id: 'upd-2b',
    eyebrow: '社区热议',
    title: '面试问答助手',
    authorName: '清遥',
    likeCount: 86,
    installCount: 654,
    summary: '适合模拟面试与复盘：开场、追问与边界检查。',
    publishedAt: daysAgoIso(2),
    coverUrl: '/market-covers/saas/preview-cards.png',
    targetType: 'skill',
    targetId: 'skill-interview-qa',
  },
  {
    id: 'upd-3',
    eyebrow: '编辑推荐',
    title: '算法陪练教练',
    authorName: '启航',
    likeCount: 204,
    installCount: 2100,
    summary: '按专题推进练习，错题自动归档回顾。',
    publishedAt: daysAgoIso(5),
    coverUrl: '/market-covers/saas/preview-outline.png',
    targetType: 'skill',
    targetId: 'skill-algo-coach',
  },
  {
    id: 'upd-3b',
    eyebrow: '学习资源',
    title: '笔记写作助手',
    authorName: '林知夏',
    likeCount: 128,
    installCount: 1320,
    summary: '用结构化提纲帮助你快速起草课程笔记。',
    publishedAt: daysAgoIso(5),
    coverUrl: '/market-covers/saas/preview-note.png',
    targetType: 'skill',
    targetId: 'skill-note-writer',
  },
  {
    id: 'upd-4',
    eyebrow: '往期精选',
    title: '课程资料整理',
    authorName: '周予安',
    likeCount: 96,
    installCount: 880,
    summary: '把讲义、作业与参考资料收进统一工作区。',
    publishedAt: daysAgoIso(9),
    coverUrl: '/market-covers/saas/preview-cards.png',
    targetType: 'skill',
    targetId: 'skill-course-pack',
  },
];

/** 今日推荐归档：按发布日倒序 */
export function listCommunityUpdates(): CommunityUpdateItem[] {
  return [...COMMUNITY_UPDATE_ITEMS].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

const README_NOTE = `# 笔记写作助手

用结构化提纲帮助你快速起草课程笔记。

## 能力

- 根据主题生成章节大纲
- 插入引用与脚注占位
- 导出复习清单

## 使用方式

1. 在对话中启用本 Skill
2. 描述课程或章节主题
3. 按提示补充要点

## 示例大纲

- 概念
- 例题
- 小结
`;

const README_INTERVIEW = `# 采访提问技巧

面向新闻与社科作业的提问设计助手。

## 包含

- 开场与破冰问题
- 追问路径
- 敏感议题伦理提示

启用后可在对话中直接调用提问模板。
`;

const README_ALGO = `# 算法刷题教练

按专题（数组、树、图、DP）生成练习计划与错题回顾。

## Meta

- 适合期末复习与面试准备
- 可与个人云盘错题笔记联动（后续）
`;

const README_COURSE = `# 课程资料整理

把讲义、作业与参考资料收成一份可分享的 Skill 工作流说明。

适合助教与课程共建场景。
`;

export const COMMUNITY_SKILL_DETAILS: CommunitySkillDetail[] = [
  {
    skillId: 'skill-note-writer',
    title: '笔记写作助手',
    skillName: 'note-writer',
    description: '结构化提纲、引用占位与复习清单，适合课堂笔记。',
    authorId: 'u-1',
    authorName: '林知夏',
    authorAvatarUrl: undefined,
    likeCount: 128,
    installCount: 1320,
    icon: {
      name: 'NotebookPen',
      color: 'var(--accent)',
      backgroundColor: 'transparent',
    },
    categoryId: 'workflows',
    liked: false,
    favorited: false,
    enabled: false,
    coverUrl: '/market-covers/doc-teal.svg',
    updatedAt: '2026-10-12',
    readmeMarkdown: README_NOTE,
    version: '1.2.0',
    scopeType: 'PERSONAL',
    fileCount: 6,
    links: [
      { label: '使用指南', href: 'https://example.invalid/note-writer' },
      { label: '更新日志', href: 'https://example.invalid/note-writer/changelog' },
    ],
    comments: [
      {
        id: 'c1',
        authorId: 'u-4',
        authorName: '若水',
        content: '提纲很实用，导出复习清单也清楚。',
        createdAt: '2026-10-14',
        likeCount: 4,
      },
      {
        id: 'c1-r1',
        authorId: 'u-1',
        authorName: '林知夏',
        content: '谢谢，复习清单还会继续补。',
        createdAt: '2026-10-15',
        likeCount: 2,
        replyToId: 'c1',
        replyToName: '若水',
      },
      {
        id: 'c2',
        authorId: 'u-5',
        authorName: 'Ming',
        content: '希望支持更多课程模板。',
        createdAt: '2026-10-13',
        likeCount: 1,
      },
    ],
  },
  {
    skillId: 'skill-interview-qa',
    title: '采访提问技巧',
    skillName: 'interview-qa',
    description: '开场、追问与伦理检查，适合新闻采访作业。',
    authorId: 'u-2',
    authorName: '清遥',
    likeCount: 86,
    installCount: 654,
    icon: {
      name: 'MessageSquare',
      color: '#3B82F6',
      backgroundColor: 'transparent',
    },
    categoryId: 'research',
    liked: true,
    favorited: false,
    enabled: true,
    coverUrl: '/market-covers/doc-blue.svg',
    updatedAt: '2026-10-20',
    readmeMarkdown: README_INTERVIEW,
    version: '2.0.0',
    scopeType: 'GROUP',
    fileCount: 4,
    links: [{ label: '示例题库', href: 'https://example.invalid/interview-qa' }],
    comments: [
      {
        id: 'c3',
        authorId: 'u-6',
        authorName: '南枝',
        content: '追问路径写得很细。',
        createdAt: '2026-10-21',
        likeCount: 2,
      },
    ],
  },
  {
    skillId: 'skill-algo-coach',
    title: '算法刷题教练',
    skillName: 'algo-coach',
    description: '专题练习计划与错题回顾，服务期末与面试。',
    authorId: 'u-3',
    authorName: '启航',
    likeCount: 204,
    installCount: 2100,
    icon: {
      name: 'BrainCircuit',
      color: '#8B5CF6',
      backgroundColor: 'transparent',
    },
    categoryId: 'generation',
    coverUrl: '/market-covers/doc-slate.svg',
    updatedAt: '2026-10-08',
    readmeMarkdown: README_ALGO,
    version: '0.9.1',
    scopeType: 'PERSONAL',
    fileCount: 9,
    links: [],
    comments: [],
  },
  {
    skillId: 'skill-course-pack',
    title: '课程资料整理',
    skillName: 'course-pack',
    description: '讲义与作业归档工作流，适合助教共建。',
    authorId: 'u-1',
    authorName: '林知夏',
    likeCount: 45,
    installCount: 312,
    icon: {
      name: 'FolderOpen',
      color: '#F59E0B',
      backgroundColor: 'transparent',
    },
    categoryId: 'workflows',
    coverUrl: '/market-covers/doc-amber.svg',
    updatedAt: '2026-09-30',
    readmeMarkdown: README_COURSE,
    version: '1.0.0',
    scopeType: 'GROUP',
    fileCount: 3,
    links: [{ label: '模板仓库', href: 'https://example.invalid/course-pack' }],
    comments: [],
  },
];

/** 可变 store：发布页写入后，首页/集市/详情可读到新 Skill（会话内） */
const communitySkillStore: CommunitySkillDetail[] = [...COMMUNITY_SKILL_DETAILS];

function toListItem(detail: CommunitySkillDetail): CommunitySkillListItem {
  return {
    skillId: detail.skillId,
    title: detail.title,
    skillName: detail.skillName,
    description: detail.description,
    authorId: detail.authorId,
    authorName: detail.authorName,
    authorAvatarUrl: detail.authorAvatarUrl,
    likeCount: detail.likeCount,
    installCount: detail.installCount,
    icon: detail.icon,
    categoryId: detail.categoryId,
    liked: detail.liked,
    favorited: detail.favorited,
    enabled: detail.enabled,
    coverUrl: detail.coverUrl,
    updatedAt: detail.updatedAt,
  };
}

/** @deprecated 请用 listCommunitySkills；保留导出名兼容旧引用 */
export const COMMUNITY_SKILL_LIST: CommunitySkillListItem[] = communitySkillStore.map(toListItem);

export function listCommunitySkills(): CommunitySkillListItem[] {
  return communitySkillStore.map(toListItem);
}

export function getCommunitySkillDetail(skillId: string): CommunitySkillDetail | undefined {
  return communitySkillStore.find((item) => item.skillId === skillId);
}

export function publishCommunitySkill(input: CommunitySkillPublishInput): CommunitySkillDetail {
  const skillId = `skill-${Date.now().toString(36)}`;
  const today = new Date().toISOString().slice(0, 10);
  const detail: CommunitySkillDetail = {
    skillId,
    title: input.title.trim(),
    skillName: input.skillName?.trim() || undefined,
    description: input.description.trim(),
    authorId: input.authorId?.trim() || 'u-me',
    authorName: input.authorName?.trim() || '我',
    authorAvatarUrl: input.authorAvatarUrl?.trim() || undefined,
    likeCount: 0,
    installCount: 0,
    icon: input.icon ?? { ...DEFAULT_ICON_SELECTION },
    categoryId: input.categoryId,
    liked: false,
    favorited: false,
    enabled: false,
    updatedAt: today,
    readmeMarkdown: input.readmeMarkdown.trim() || `# ${input.title.trim()}\n\n`,
    version: '0.1.0',
    scopeType: input.scopeType,
    fileCount: Math.max(1, input.attachments?.length ?? 0),
    links: [],
    comments: [],
    attachments: input.attachments?.length ? [...input.attachments] : undefined,
  };
  communitySkillStore.unshift(detail);
  return detail;
}
