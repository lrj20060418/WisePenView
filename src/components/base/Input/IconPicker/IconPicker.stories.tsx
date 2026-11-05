import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import styles from '../Input.stories.module.scss';
import { DEFAULT_ICON_SELECTION } from './iconCatalog';
import IconPicker, { IconPickerContent, type IconPickerSelection } from './index';

function IconPickerDemo() {
  const [value, setValue] = useState<IconPickerSelection>({ ...DEFAULT_ICON_SELECTION });

  return (
    <div className={styles.stack}>
      <IconPicker label="选择图标" value={value} onSelect={setValue} />
      <p className={styles.hint}>
        {value.name} · {value.color} · {value.backgroundColor}
      </p>
      <IconPickerContent value={value} onSelect={setValue} />
    </div>
  );
}

const meta = {
  title: 'Input/IconPicker',
  component: IconPicker,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof IconPicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: {
    label: '选择图标',
    onSelect: () => undefined,
  },
  render: () => <IconPickerDemo />,
};
