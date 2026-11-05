/**
 * Skill detail: header + README + aside + comments (note-style compose).
 */
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';

import AppButton from '@/components/base/Button/AppButton';

import MarketSkillAside from '../_components/MarketSkillAside';
import MarketSkillComments from '../_components/MarketSkillComments';
import MarketSkillDetailHeader from '../_components/MarketSkillDetailHeader';
import MarketSkillReadme from '../_components/MarketSkillReadme';
import type { CommunitySkillComment, CommunitySkillDetail } from '../_mock/communityMarket.mock';
import { getCommunitySkillDetail } from '../_mock/communityMarket.mock';
import { MARKET_PATH } from '../market.paths';
import page from './style.module.scss';

function MarketSkillDetailContent({ detail }: { detail: CommunitySkillDetail }) {
  const { t } = useTranslation('market');
  const [enabled, setEnabled] = useState(detail.enabled ?? false);
  const [favorited, setFavorited] = useState(detail.favorited ?? false);
  const [liked, setLiked] = useState(detail.liked ?? false);
  const [likeCount, setLikeCount] = useState(detail.likeCount);
  const [comments, setComments] = useState<CommunitySkillComment[]>(detail.comments);

  const scopeLabel =
    detail.scopeType === 'GROUP'
      ? t('page.skillDetail.scopeGroup')
      : t('page.skillDetail.scopePersonal');

  const handleLike = () => {
    setLiked((prev) => {
      const next = !prev;
      setLikeCount((count) => Math.max(0, count + (next ? 1 : -1)));
      return next;
    });
  };

  const currentUserId = 'u-me';
  const currentUserName = t('page.skillPublish.previewAuthor');

  const handleCommentSubmit = (content: string, replyTo?: { id: string; authorName: string }) => {
    const today = new Date().toISOString().slice(0, 10);
    setComments((prev) => [
      {
        id: `c-${Date.now().toString(36)}`,
        authorId: currentUserId,
        authorName: currentUserName,
        content,
        createdAt: today,
        likeCount: 0,
        replyToId: replyTo?.id,
        replyToName: replyTo?.authorName,
      },
      ...prev,
    ]);
  };

  const handleCommentToggleLike = (commentId: string) => {
    setComments((prev) =>
      prev.map((comment) => {
        if (comment.id !== commentId) return comment;
        const wasLiked = Boolean(comment.liked);
        const nextLiked = !wasLiked;
        return {
          ...comment,
          liked: nextLiked,
          likeCount: Math.max(0, (comment.likeCount ?? 0) + (nextLiked ? 1 : -1)),
        };
      })
    );
  };

  const handleCommentDelete = (commentId: string) => {
    setComments((prev) =>
      prev.map((comment) =>
        comment.id === commentId ? { ...comment, deleted: true, content: '' } : comment
      )
    );
  };

  return (
    <div className={page.page}>
      <MarketSkillDetailHeader
        title={detail.title}
        description={detail.description}
        icon={detail.icon}
        authorName={detail.authorName}
        authorAvatarUrl={detail.authorAvatarUrl}
        likeCount={likeCount}
        installCount={detail.installCount}
        enabled={enabled}
        favorited={favorited}
        liked={liked}
        enableLabel={t('page.skillDetail.enable')}
        enabledLabel={t('page.skillDetail.enabled')}
        favoriteLabel={t('page.skillDetail.favorite')}
        favoritedLabel={t('page.skillDetail.favorited')}
        likeLabel={t('page.skillDetail.like')}
        likedLabel={t('page.skillDetail.liked')}
        onEnable={() => setEnabled((v) => !v)}
        onFavorite={() => setFavorited((v) => !v)}
        onLike={handleLike}
      />
      <div className={page.body}>
        <div className={page.mainCol}>
          <MarketSkillReadme content={detail.readmeMarkdown} />
        </div>
        <div className={page.asideCol}>
          <MarketSkillAside
            metaTitle={t('page.skillDetail.metaTitle')}
            linksTitle={t('page.skillDetail.linksTitle')}
            metaItems={[
              { label: t('page.skillDetail.metaVersion'), value: detail.version },
              {
                label: t('page.skillDetail.metaUpdatedAt'),
                value: detail.updatedAt ?? '�',
              },
              { label: t('page.skillDetail.metaScope'), value: scopeLabel },
              {
                label: t('page.skillDetail.metaFileCount'),
                value: String(detail.fileCount),
              },
            ]}
            links={detail.links}
          />
          <MarketSkillComments
            title={t('page.skillDetail.commentsTitle')}
            empty={t('page.skillDetail.commentsEmpty')}
            placeholder={t('page.skillDetail.commentPlaceholder')}
            replyPlaceholder={(name) => t('page.skillDetail.commentReplyPlaceholder', { name })}
            publishLabel={t('page.skillDetail.commentPublish')}
            cancelLabel={t('page.skillDetail.commentCancel')}
            insertEmojiLabel={t('page.skillDetail.commentInsertEmoji')}
            sortLatestLabel={t('page.skillDetail.commentSortLatest')}
            sortHottestLabel={t('page.skillDetail.commentSortHottest')}
            sortAriaLabel={t('page.skillDetail.commentSortAria')}
            likeLabel={t('page.skillDetail.commentLike')}
            unlikeLabel={t('page.skillDetail.commentUnlike')}
            replyLabel={t('page.skillDetail.commentReply')}
            replyActionLabel={(name) => t('page.skillDetail.commentReplyAction', { name })}
            replyToLabel={(name) => t('page.skillDetail.commentReplyTo', { name })}
            deleteLabel={t('page.skillDetail.commentDelete')}
            deletedLabel={t('page.skillDetail.commentDeleted')}
            replyCountLabel={(count) => t('page.skillDetail.commentReplyCount', { count })}
            collapseRepliesLabel={t('page.skillDetail.commentCollapseReplies')}
            currentUserId={currentUserId}
            comments={comments}
            onSubmit={handleCommentSubmit}
            onToggleLike={handleCommentToggleLike}
            onDelete={handleCommentDelete}
          />
        </div>
      </div>
    </div>
  );
}

function MarketSkillDetailPage() {
  const { t } = useTranslation('market');
  const navigate = useNavigate();
  const { skillId = '' } = useParams<{ skillId: string }>();
  const detail = getCommunitySkillDetail(skillId);

  if (!detail) {
    return (
      <div className={page.notFound}>
        <h1 className={page.notFoundTitle}>{t('page.skillDetail.notFoundTitle')}</h1>
        <p className={page.notFoundHint}>{t('page.skillDetail.notFoundHint')}</p>
        <AppButton variant="primary" onPress={() => navigate(MARKET_PATH.root)}>
          {t('page.skillDetail.back')}
        </AppButton>
      </div>
    );
  }

  return <MarketSkillDetailContent key={detail.skillId} detail={detail} />;
}

export default MarketSkillDetailPage;
