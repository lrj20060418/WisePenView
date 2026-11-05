/**
 * Community shell top bar: breadcrumb or title | search | publish.
 */
import { ChevronRight, Plus } from 'lucide-react';

import AppBreadcrumb from '@/components/base/AppBreadcrumb';
import AppButton from '@/components/base/Button/AppButton';
import { SearchField } from '@/components/base/Input';

import type { MarketCommunityTopBarProps } from './index.type';
import styles from './style.module.scss';

function MarketCommunityTopBar({
  title,
  breadcrumbItems,
  breadcrumbAriaLabel,
  showPublish = true,
  publishLabel,
  searchPlaceholder,
  searchAriaLabel,
  searchValue,
  onSearchChange,
  onSearchSubmit,
  onPublish,
}: MarketCommunityTopBarProps) {
  const showBreadcrumb = Boolean(breadcrumbItems && breadcrumbItems.length > 0);

  return (
    <header className={styles.root}>
      <div className={styles.bar}>
        <div
          className={showPublish ? styles.toolbar : `${styles.toolbar} ${styles.toolbarSearchEnd}`}
        >
          <div className={styles.leading}>
            {showBreadcrumb ? (
              <>
                <span className={styles.titleSrOnly}>{title}</span>
                <AppBreadcrumb
                  items={breadcrumbItems!}
                  ariaLabel={breadcrumbAriaLabel ?? title}
                  className={styles.breadcrumb}
                  separator={
                    <ChevronRight className={styles.breadcrumbSep} size={14} aria-hidden="true" />
                  }
                />
              </>
            ) : (
              <h1 className={styles.title}>{title}</h1>
            )}
          </div>

          <div className={styles.trailing}>
            <div className={styles.search}>
              <SearchField
                value={searchValue}
                onChange={onSearchChange}
                aria-label={searchAriaLabel}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') onSearchSubmit();
                }}
              >
                <SearchField.Group>
                  <SearchField.SearchIcon />
                  <SearchField.Input placeholder={searchPlaceholder} />
                  <SearchField.ClearButton />
                </SearchField.Group>
              </SearchField>
            </div>

            {showPublish ? (
              <div className={styles.actions}>
                <AppButton
                  variant="primary"
                  size="sm"
                  className={styles.publish}
                  onPress={onPublish}
                >
                  <Plus size={14} aria-hidden="true" />
                  {publishLabel}
                </AppButton>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}

export default MarketCommunityTopBar;
