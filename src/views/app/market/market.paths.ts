/** 资料集市路由路径常量（与 router `path: 'market'` 对齐） */

export const MARKET_PATH = {
  root: '/market',
  /** 今日推荐归档 */
  updates: '/market/updates',
  /** Skill 集市子页（分类浏览） */
  skills: '/market/skills',
  /** Community 风格发布 Skill */
  skillPublish: '/market/skills/publish',
  skill: (skillId: string) => `/market/skills/${skillId}`,
} as const;
