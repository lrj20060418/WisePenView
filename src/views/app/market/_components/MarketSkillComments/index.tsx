/**
 * Skill detail comments — aligned with note ResourceInteractionPanel:
 * sort, like, reply, delete, relative time, nested replies.
 */
import { clsx } from 'clsx';
import { ChevronDown, ChevronUp, Heart, MessageCircle, Trash2 } from 'lucide-react';
import { type Key, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import AppAvatar from '@/components/base/Avatar';
import AppButton from '@/components/base/Button/AppButton';
import AppIconButton from '@/components/base/Button/AppIconButton';
import { CommentInput } from '@/components/base/Input';
import { Tabs } from '@/components/base/Tabs';
import { Tooltip } from '@/components/base/Tooltip';
import {
  formatRelativeTimestamp,
  formatTimestampToDateTime,
  parseTimestampToDate,
} from '@/utils/format/formatTime';

import type { CommunitySkillComment } from '../../_mock/communityMarket.mock';
import type {
  MarketSkillCommentReplyTarget,
  MarketSkillCommentSortBy,
  MarketSkillCommentsProps,
} from './index.type';
import styles from './style.module.scss';

function authorInitial(name: string): string {
  return name.trim().charAt(0) || '?';
}

function CommentItem({
  comment,
  currentUserId,
  likeLabel,
  unlikeLabel,
  replyLabel,
  replyActionLabel,
  replyToLabel,
  deleteLabel,
  deletedLabel,
  onReply,
  onLike,
  onDelete,
}: {
  comment: CommunitySkillComment;
  currentUserId: string;
  likeLabel: string;
  unlikeLabel: string;
  replyLabel: string;
  replyActionLabel: (name: string) => string;
  replyToLabel: (name: string) => string;
  deleteLabel: string;
  deletedLabel: string;
  onReply: (comment: CommunitySkillComment) => void;
  onLike: (commentId: string) => void;
  onDelete: (commentId: string) => void;
}) {
  const { i18n } = useTranslation();
  const locale = i18n.resolvedLanguage === 'en-US' ? 'en-US' : 'zh-CN';
  const liked = Boolean(comment.liked);
  const likeCount = comment.likeCount ?? 0;
  const actionLikeLabel = liked ? unlikeLabel : likeLabel;
  const canDelete = Boolean(comment.authorId) && comment.authorId === currentUserId;
  const commentDate = parseTimestampToDate(comment.createdAt);
  const absoluteTime = commentDate ? formatTimestampToDateTime(commentDate) : comment.createdAt;
  const relativeTime = commentDate
    ? formatRelativeTimestamp(commentDate, locale) || comment.createdAt
    : comment.createdAt;
  const dateTime = commentDate?.toISOString() ?? comment.createdAt;

  const likeButton = (
    <AppButton
      variant="ghost"
      size="sm"
      className={clsx(styles.actionIcon, liked && styles.likedButton)}
      aria-label={actionLikeLabel}
      onPress={() => onLike(comment.id)}
    >
      <Heart size={14} aria-hidden fill={liked ? 'currentColor' : 'none'} />
      {likeCount > 0 ? <span className={styles.likeCount}>{likeCount}</span> : null}
    </AppButton>
  );

  return (
    <article className={styles.item}>
      <AppAvatar aria-label={comment.authorName} className={styles.avatar}>
        {comment.authorAvatarUrl ? (
          <AppAvatar.Image src={comment.authorAvatarUrl} alt={comment.authorName} />
        ) : null}
        <AppAvatar.Fallback>{authorInitial(comment.authorName)}</AppAvatar.Fallback>
      </AppAvatar>

      <div className={styles.body}>
        <div className={styles.authorLine}>
          <div className={styles.authorMeta}>
            <strong className={styles.authorName}>{comment.authorName}</strong>
            {comment.replyToName ? (
              <span className={styles.replyTo}>{replyToLabel(comment.replyToName)}</span>
            ) : null}
          </div>
          <time className={styles.time} dateTime={dateTime} title={absoluteTime}>
            {relativeTime}
          </time>
        </div>

        {comment.deleted ? (
          <p className={styles.deletedText}>{deletedLabel}</p>
        ) : (
          <>
            {comment.content.trim() ? <p className={styles.content}>{comment.content}</p> : null}
            <div className={styles.actions}>
              <AppIconButton
                icon={<MessageCircle size={14} aria-hidden />}
                label={replyActionLabel(comment.authorName)}
                size="sm"
                className={styles.actionIcon}
                tooltip={{ content: replyLabel }}
                onPress={() => onReply(comment)}
              />
              <Tooltip>
                {likeButton}
                <Tooltip.Content>{actionLikeLabel}</Tooltip.Content>
              </Tooltip>
              {canDelete ? (
                <AppIconButton
                  icon={<Trash2 size={14} aria-hidden />}
                  label={deleteLabel}
                  size="sm"
                  className={styles.actionIcon}
                  tooltip={{ content: deleteLabel }}
                  onPress={() => onDelete(comment.id)}
                />
              ) : null}
            </div>
          </>
        )}
      </div>
    </article>
  );
}

function MarketSkillComments({
  title,
  empty,
  placeholder,
  replyPlaceholder,
  publishLabel,
  cancelLabel,
  insertEmojiLabel,
  sortLatestLabel,
  sortHottestLabel,
  sortAriaLabel,
  likeLabel,
  unlikeLabel,
  replyLabel,
  replyActionLabel,
  replyToLabel,
  deleteLabel,
  deletedLabel,
  replyCountLabel,
  collapseRepliesLabel,
  currentUserId,
  comments,
  onSubmit,
  onToggleLike,
  onDelete,
}: MarketSkillCommentsProps) {
  const [draft, setDraft] = useState('');
  const [replyDraft, setReplyDraft] = useState('');
  const [sortBy, setSortBy] = useState<MarketSkillCommentSortBy>('CREATE_TIME');
  const [replyTarget, setReplyTarget] = useState<MarketSkillCommentReplyTarget | null>(null);
  const [expandedRoots, setExpandedRoots] = useState<ReadonlySet<string>>(() => new Set());

  const canSubmit = Boolean(draft.trim());
  const canSubmitReply = Boolean(replyDraft.trim());

  const sortOptions: Array<{ key: MarketSkillCommentSortBy; label: string }> = [
    { key: 'CREATE_TIME', label: sortLatestLabel },
    { key: 'LIKE_COUNT', label: sortHottestLabel },
  ];

  /**
   * @wisepen-manual-memo
   * 为什么：根评论需要按排序规则过滤并拷贝排序，渲染期直接算会反复分配数组。
   * 收益：仅在评论列表或排序键变化时重建根列表。
   * 失效条件：排序维度扩展（如热度加权）时，需同步更新比较逻辑与依赖。
   */
  const roots = useMemo(() => {
    const list = comments.filter((item) => !item.replyToId);
    if (sortBy === 'LIKE_COUNT') {
      list.sort((a, b) => {
        const likeDiff = (b.likeCount ?? 0) - (a.likeCount ?? 0);
        if (likeDiff !== 0) return likeDiff;
        return b.createdAt.localeCompare(a.createdAt);
      });
    } else {
      list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    }
    return list;
  }, [comments, sortBy]);

  /**
   * @wisepen-manual-memo
   * 为什么：回复按根评论聚合后供展开列表读取，避免每次渲染扫全量评论建 Map。
   * 收益：评论不变时复用同一份 replies 映射。
   * 失效条件：回复挂载规则（如多层嵌套）变化时，需重写聚合逻辑。
   */
  const repliesByRoot = useMemo(() => {
    const map = new Map<string, CommunitySkillComment[]>();
    for (const item of comments) {
      if (!item.replyToId) continue;
      const list = map.get(item.replyToId) ?? [];
      list.push(item);
      map.set(item.replyToId, list);
    }
    for (const list of map.values()) {
      list.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    }
    return map;
  }, [comments]);

  const handleSortSelectionChange = (key: Key) => {
    const next = String(key);
    if (next === 'CREATE_TIME' || next === 'LIKE_COUNT') {
      setSortBy(next);
    }
  };

  const handleRootSubmit = () => {
    const content = draft.trim();
    if (!content) return;
    onSubmit(content);
    setDraft('');
  };

  const handleReplySubmit = () => {
    const content = replyDraft.trim();
    if (!content || !replyTarget) return;
    onSubmit(content, replyTarget);
    setReplyDraft('');
    setReplyTarget(null);
    setExpandedRoots((prev) => new Set(prev).add(replyTarget.id));
  };

  const startReply = (comment: CommunitySkillComment) => {
    const rootId = comment.replyToId ?? comment.id;
    setReplyTarget({ id: rootId, authorName: comment.authorName });
    setReplyDraft('');
    setExpandedRoots((prev) => new Set(prev).add(rootId));
  };

  const toggleReplies = (rootId: string) => {
    setExpandedRoots((prev) => {
      const next = new Set(prev);
      if (next.has(rootId)) next.delete(rootId);
      else next.add(rootId);
      return next;
    });
  };

  return (
    <section className={styles.section} aria-label={title}>
      <header className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
        <Tabs
          variant="secondary"
          selectedKey={sortBy}
          onSelectionChange={handleSortSelectionChange}
          className={styles.sortTabs}
        >
          <Tabs.ListContainer>
            <Tabs.List className={styles.sortTabsList} aria-label={sortAriaLabel}>
              {sortOptions.map((option) => (
                <Tabs.Tab key={option.key} id={option.key} className={styles.sortTab}>
                  {option.label}
                  <Tabs.Indicator />
                </Tabs.Tab>
              ))}
            </Tabs.List>
          </Tabs.ListContainer>
        </Tabs>
      </header>

      <div className={styles.thread}>
        {roots.length === 0 ? (
          <p className={styles.empty}>{empty}</p>
        ) : (
          <ul className={styles.list}>
            {roots.map((root) => {
              const replies = repliesByRoot.get(root.id) ?? [];
              const expanded = expandedRoots.has(root.id) || Boolean(replyTarget?.id === root.id);
              const showReplies = expanded && replies.length > 0;

              return (
                <li key={root.id} className={styles.threadItem}>
                  <CommentItem
                    comment={root}
                    currentUserId={currentUserId}
                    likeLabel={likeLabel}
                    unlikeLabel={unlikeLabel}
                    replyLabel={replyLabel}
                    replyActionLabel={replyActionLabel}
                    replyToLabel={replyToLabel}
                    deleteLabel={deleteLabel}
                    deletedLabel={deletedLabel}
                    onReply={startReply}
                    onLike={onToggleLike}
                    onDelete={onDelete}
                  />

                  {replies.length > 0 ? (
                    <button
                      type="button"
                      className={styles.replyToggle}
                      onClick={() => toggleReplies(root.id)}
                    >
                      {expanded ? (
                        <ChevronUp size={14} aria-hidden />
                      ) : (
                        <ChevronDown size={14} aria-hidden />
                      )}
                      {expanded ? collapseRepliesLabel : replyCountLabel(replies.length)}
                    </button>
                  ) : null}

                  {showReplies ? (
                    <ul className={styles.replyList}>
                      {replies.map((reply) => (
                        <li key={reply.id}>
                          <CommentItem
                            comment={reply}
                            currentUserId={currentUserId}
                            likeLabel={likeLabel}
                            unlikeLabel={unlikeLabel}
                            replyLabel={replyLabel}
                            replyActionLabel={replyActionLabel}
                            replyToLabel={replyToLabel}
                            deleteLabel={deleteLabel}
                            deletedLabel={deletedLabel}
                            onReply={startReply}
                            onLike={onToggleLike}
                            onDelete={onDelete}
                          />
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {replyTarget?.id === root.id ? (
                    <div className={styles.inlineComposer}>
                      <CommentInput
                        value={replyDraft}
                        placeholder={replyPlaceholder(replyTarget.authorName)}
                        pendingImages={[]}
                        canSubmit={canSubmitReply}
                        imageUploadEnabled={false}
                        actionsPlacement="end"
                        autoFocus
                        labels={{
                          insertEmoji: insertEmojiLabel,
                          addImage: '',
                          removeImage: () => '',
                          submit: publishLabel,
                          cancel: cancelLabel,
                        }}
                        onChange={setReplyDraft}
                        onAddImages={() => undefined}
                        onRemoveImage={() => undefined}
                        onCancel={() => {
                          setReplyTarget(null);
                          setReplyDraft('');
                        }}
                        onSubmit={handleReplySubmit}
                      />
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div className={styles.composer}>
        <CommentInput
          value={draft}
          placeholder={placeholder}
          pendingImages={[]}
          canSubmit={canSubmit}
          imageUploadEnabled={false}
          actionsPlacement="end"
          labels={{
            insertEmoji: insertEmojiLabel,
            addImage: '',
            removeImage: () => '',
            submit: publishLabel,
          }}
          onChange={setDraft}
          onAddImages={() => undefined}
          onRemoveImage={() => undefined}
          onSubmit={handleRootSubmit}
        />
      </div>
    </section>
  );
}

export default MarketSkillComments;
