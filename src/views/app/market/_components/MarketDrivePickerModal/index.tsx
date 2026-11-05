/**
 * Pick personal drive resources for Skill publish (reuses DriveNavigator).
 */
import { useState } from 'react';

import AppModal from '@/components/base/AppModal';
import AppButton from '@/components/base/Button/AppButton';
import type { DriveSelectionItem } from '@/components/business/Drive/common/driveComponentModel';
import DriveNavigator from '@/components/business/Drive/DriveNavigator';

import type { MarketDrivePickerModalProps } from './index.type';
import styles from './style.module.scss';

function MarketDrivePickerModal({
  isOpen,
  title,
  description,
  cancelLabel,
  confirmLabel,
  onOpenChange,
  onConfirm,
}: MarketDrivePickerModalProps) {
  const [selected, setSelected] = useState<DriveSelectionItem[]>([]);

  const close = () => {
    setSelected([]);
    onOpenChange(false);
  };

  const handleConfirm = () => {
    const resources = selected.filter(
      (item) => (item.kind === 'resource' || item.kind === 'link') && item.resourceId
    );
    onConfirm(resources);
    close();
  };

  return (
    <AppModal
      isOpen={isOpen}
      onOpenChange={(open) => {
        if (!open) close();
        else onOpenChange(true);
      }}
      title={title}
      description={description}
      size="md"
      actions={
        <>
          <AppButton variant="secondary" onPress={close}>
            {cancelLabel}
          </AppButton>
          <AppButton variant="primary" isDisabled={selected.length === 0} onPress={handleConfirm}>
            {confirmLabel}
          </AppButton>
        </>
      }
    >
      <div className={styles.body}>
        <DriveNavigator
          scope={{ type: 'personal' }}
          selectableTypes={['resource', 'link']}
          multiple
          onChange={setSelected}
        />
      </div>
    </AppModal>
  );
}

export default MarketDrivePickerModal;
