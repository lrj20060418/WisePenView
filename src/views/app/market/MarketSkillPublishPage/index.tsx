/**
 * Publish Skill — editor desk + live list preview.
 * P0: no card chrome, top CTA, compact preview
 * P1: advanced settings collapsed
 * P2: dashed drive drop zone + 72px identity icon
 */
import { Label, ListBox, toast } from '@heroui/react';
import { useMount } from 'ahooks';
import { ChevronDown, ChevronUp, FileText, Plus, X } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import AppButton from '@/components/base/Button/AppButton';
import AppIconButton from '@/components/base/Button/AppIconButton';
import {
  FormField,
  IconPicker,
  type IconPickerSelection,
  Input,
  Select,
  TextArea,
} from '@/components/base/Input';
import { DEFAULT_ICON_SELECTION } from '@/components/base/Input/IconPicker/iconCatalog';
import type { DriveSelectionItem } from '@/components/business/Drive/common/driveComponentModel';
import { useUserService } from '@/domains';
import type { User } from '@/domains/User';
import { useAppAuth } from '@/layouts/App/_context';

import MarketDrivePickerModal from '../_components/MarketDrivePickerModal';
import MarketSkillCard from '../_components/MarketSkillCard';
import {
  COMMUNITY_SKILL_CATEGORIES,
  type CommunityDriveAttachment,
  type CommunitySkillCategoryId,
  type CommunitySkillListItem,
  publishCommunitySkill,
} from '../_mock/communityMarket.mock';
import { MARKET_PATH } from '../market.paths';
import page from './style.module.scss';

type ScopeKey = 'PERSONAL' | 'GROUP';

function toAttachment(item: DriveSelectionItem): CommunityDriveAttachment | null {
  if (!item.resourceId) return null;
  return {
    resourceId: item.resourceId,
    resourceName: item.label?.trim() || item.resourceId,
    resourceType: item.resourceType,
  };
}

function MarketSkillPublishPage() {
  const { t } = useTranslation('market');
  const navigate = useNavigate();
  const appAuth = useAppAuth();
  const userService = useUserService();
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [readmeMarkdown, setReadmeMarkdown] = useState('');
  const [scopeType, setScopeType] = useState<ScopeKey>('PERSONAL');
  const [categoryId, setCategoryId] = useState<CommunitySkillCategoryId>('workflows');
  const [icon, setIcon] = useState<IconPickerSelection>({ ...DEFAULT_ICON_SELECTION });
  const [attachments, setAttachments] = useState<CommunityDriveAttachment[]>([]);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useMount(() => {
    if (!appAuth.isAuthenticated) return;
    void userService.getUserInfo().then(setCurrentUser);
  });

  const authorName =
    currentUser?.nickname?.trim() ||
    currentUser?.username?.trim() ||
    t('page.skillPublish.previewAuthor');
  const authorAvatarUrl = currentUser?.avatar?.trim() || undefined;
  const authorId = currentUser?.id?.trim() || 'u-me';

  const previewItem: CommunitySkillListItem = {
    skillId: 'preview',
    title: title.trim() || t('page.skillPublish.previewEmptyTitle'),
    description: description.trim() || t('page.skillPublish.previewEmptyDesc'),
    authorId,
    authorName,
    authorAvatarUrl,
    likeCount: 0,
    installCount: 0,
    icon,
    categoryId,
  };

  const canSubmit =
    title.trim().length > 0 && description.trim().length > 0 && Boolean(icon.name) && !submitting;

  const handleDriveConfirm = (items: DriveSelectionItem[]) => {
    const next = items
      .map(toAttachment)
      .filter((item): item is CommunityDriveAttachment => Boolean(item));
    setAttachments((prev) => {
      const seen = new Set(prev.map((item) => item.resourceId));
      const merged = [...prev];
      for (const item of next) {
        if (seen.has(item.resourceId)) continue;
        seen.add(item.resourceId);
        merged.push(item);
      }
      return merged;
    });
  };

  const removeAttachment = (resourceId: string) => {
    setAttachments((prev) => prev.filter((item) => item.resourceId !== resourceId));
  };

  const handleSubmit = () => {
    if (!canSubmit) {
      toast.danger(t('page.skillPublish.validation'));
      return;
    }
    setSubmitting(true);
    try {
      const created = publishCommunitySkill({
        title,
        description,
        readmeMarkdown,
        scopeType,
        categoryId,
        icon,
        authorId,
        authorName,
        authorAvatarUrl,
        attachments,
      });
      toast.success(t('page.skillPublish.success'));
      navigate(MARKET_PATH.skill(created.skillId));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={page.page}>
      <header className={page.hero}>
        <div className={page.heroCopy}>
          <h1 className={page.title}>{t('page.skillPublish.title')}</h1>
        </div>
        <div className={page.heroActions}>
          <AppButton variant="secondary" size="sm" onPress={() => navigate(MARKET_PATH.skills)}>
            {t('page.skillPublish.cancel')}
          </AppButton>
          <AppButton variant="primary" size="sm" isDisabled={!canSubmit} onPress={handleSubmit}>
            {submitting ? t('page.skillPublish.submitting') : t('page.skillPublish.submit')}
          </AppButton>
        </div>
      </header>

      <div className={page.layout}>
        <div className={page.stack}>
          <section className={page.section}>
            <div className={page.identityRow}>
              <IconPicker
                label={t('page.skillPublish.pickIcon')}
                value={icon}
                triggerVariant="tile"
                onSelect={(selection) => setIcon(selection)}
              />
              <div className={page.fields}>
                <FormField
                  label={t('page.skillPublish.fieldTitle')}
                  value={title}
                  onChange={setTitle}
                  aria-label={t('page.skillPublish.fieldTitle')}
                  isRequired
                >
                  <Input placeholder={t('page.skillPublish.fieldTitlePlaceholder')} />
                </FormField>
                <FormField
                  label={t('page.skillPublish.fieldDescription')}
                  value={description}
                  onChange={setDescription}
                  aria-label={t('page.skillPublish.fieldDescription')}
                  isRequired
                >
                  <TextArea
                    rows={3}
                    placeholder={t('page.skillPublish.fieldDescriptionPlaceholder')}
                  />
                </FormField>
              </div>
            </div>
          </section>

          <section className={page.section}>
            <div className={page.sectionHead}>
              <h2 className={page.sectionTitle}>{t('page.skillPublish.sectionFiles')}</h2>
            </div>
            {attachments.length === 0 ? (
              <button type="button" className={page.attachDrop} onClick={() => setPickerOpen(true)}>
                <Plus size={18} aria-hidden="true" />
                <span className={page.attachDropTitle}>{t('page.skillPublish.pickFromDrive')}</span>
                <span className={page.attachDropHint}>{t('page.skillPublish.filesEmpty')}</span>
              </button>
            ) : (
              <>
                <div className={page.attachToolbar}>
                  <AppButton variant="secondary" size="sm" onPress={() => setPickerOpen(true)}>
                    <Plus size={14} aria-hidden="true" />
                    {t('page.skillPublish.pickFromDrive')}
                  </AppButton>
                </div>
                <ul className={page.attachList}>
                  {attachments.map((item) => (
                    <li key={item.resourceId} className={page.attachItem}>
                      <FileText size={16} aria-hidden="true" />
                      <span className={page.attachName}>{item.resourceName}</span>
                      {item.resourceType ? (
                        <span className={page.attachMeta}>{item.resourceType}</span>
                      ) : null}
                      <AppIconButton
                        icon={<X size={14} aria-hidden="true" />}
                        label={t('page.skillPublish.removeFile')}
                        size="sm"
                        variant="ghost"
                        onPress={() => removeAttachment(item.resourceId)}
                      />
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>

          <section className={page.section}>
            <button
              type="button"
              className={page.moreToggle}
              aria-expanded={moreOpen}
              onClick={() => setMoreOpen((open) => !open)}
            >
              <span className={page.moreToggleLabel}>{t('page.skillPublish.sectionMore')}</span>
              {moreOpen ? (
                <ChevronUp size={16} aria-hidden="true" />
              ) : (
                <ChevronDown size={16} aria-hidden="true" />
              )}
            </button>

            {moreOpen ? (
              <div className={page.moreBody}>
                <FormField
                  label={t('page.skillPublish.fieldReadme')}
                  value={readmeMarkdown}
                  onChange={setReadmeMarkdown}
                  aria-label={t('page.skillPublish.fieldReadme')}
                >
                  <TextArea rows={8} placeholder={t('page.skillPublish.fieldReadmePlaceholder')} />
                </FormField>
                <div className={page.twoCol}>
                  <div className={page.selectField}>
                    <span className={page.selectLabel}>{t('page.skillPublish.fieldCategory')}</span>
                    <Select
                      aria-label={t('page.skillPublish.fieldCategory')}
                      value={categoryId}
                      onChange={(value) => {
                        if (
                          typeof value === 'string' &&
                          COMMUNITY_SKILL_CATEGORIES.some((c) => c.id === value)
                        ) {
                          setCategoryId(value as CommunitySkillCategoryId);
                        }
                      }}
                    >
                      <Select.Trigger />
                      <Select.Popover>
                        <ListBox>
                          {COMMUNITY_SKILL_CATEGORIES.map((category) => (
                            <ListBox.Item
                              key={category.id}
                              id={category.id}
                              textValue={t(category.labelKey)}
                            >
                              <Label>{t(category.labelKey)}</Label>
                            </ListBox.Item>
                          ))}
                        </ListBox>
                      </Select.Popover>
                    </Select>
                  </div>
                  <div className={page.selectField}>
                    <span className={page.selectLabel}>{t('page.skillPublish.fieldScope')}</span>
                    <Select
                      aria-label={t('page.skillPublish.fieldScope')}
                      value={scopeType}
                      onChange={(value) => {
                        if (value === 'PERSONAL' || value === 'GROUP') setScopeType(value);
                      }}
                    >
                      <Select.Trigger />
                      <Select.Popover>
                        <ListBox>
                          <ListBox.Item
                            id="PERSONAL"
                            textValue={t('page.skillDetail.scopePersonal')}
                          >
                            <Label>{t('page.skillDetail.scopePersonal')}</Label>
                          </ListBox.Item>
                          <ListBox.Item id="GROUP" textValue={t('page.skillDetail.scopeGroup')}>
                            <Label>{t('page.skillDetail.scopeGroup')}</Label>
                          </ListBox.Item>
                        </ListBox>
                      </Select.Popover>
                    </Select>
                  </div>
                </div>
              </div>
            ) : null}
          </section>
        </div>

        <aside className={page.previewPane}>
          <h2 className={page.previewTitle}>{t('page.skillPublish.previewTitle')}</h2>
          <div className={page.previewStage}>
            <MarketSkillCard
              item={previewItem}
              icon={icon}
              tryLabel={t('page.community.tryInApp')}
              onOpen={() => undefined}
              onTry={() => undefined}
            />
          </div>
          <p className={page.previewNote}>
            {attachments.length > 0
              ? t('page.skillPublish.previewFiles', { count: attachments.length })
              : t('page.skillPublish.previewNote')}
          </p>
        </aside>
      </div>

      <MarketDrivePickerModal
        isOpen={pickerOpen}
        title={t('page.skillPublish.cloudPickerTitle')}
        description={t('page.skillPublish.cloudPickerDescription')}
        cancelLabel={t('page.skillPublish.cancel')}
        confirmLabel={t('page.skillPublish.cloudPickerConfirm')}
        onOpenChange={setPickerOpen}
        onConfirm={handleDriveConfirm}
      />
    </div>
  );
}

export default MarketSkillPublishPage;
