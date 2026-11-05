import type { CommunitySkillComment } from '../../_mock/communityMarket.mock';

export type MarketSkillCommentSortBy = 'CREATE_TIME' | 'LIKE_COUNT';

export interface MarketSkillCommentReplyTarget {
  id: string;
  authorName: string;
}

export interface MarketSkillCommentsProps {
  title: string;
  empty: string;
  placeholder: string;
  replyPlaceholder: (name: string) => string;
  publishLabel: string;
  cancelLabel: string;
  insertEmojiLabel: string;
  sortLatestLabel: string;
  sortHottestLabel: string;
  sortAriaLabel: string;
  likeLabel: string;
  unlikeLabel: string;
  replyLabel: string;
  replyActionLabel: (name: string) => string;
  replyToLabel: (name: string) => string;
  deleteLabel: string;
  deletedLabel: string;
  replyCountLabel: (count: number) => string;
  collapseRepliesLabel: string;
  currentUserId: string;
  comments: CommunitySkillComment[];
  onSubmit: (content: string, replyTo?: MarketSkillCommentReplyTarget) => void;
  onToggleLike: (commentId: string) => void;
  onDelete: (commentId: string) => void;
}
