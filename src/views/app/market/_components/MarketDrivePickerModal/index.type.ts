import type { DriveSelectionItem } from '@/components/business/Drive/common/driveComponentModel';

export interface MarketDrivePickerModalProps {
  isOpen: boolean;
  title: string;
  description?: string;
  cancelLabel: string;
  confirmLabel: string;
  onOpenChange: (open: boolean) => void;
  onConfirm: (items: DriveSelectionItem[]) => void;
}
