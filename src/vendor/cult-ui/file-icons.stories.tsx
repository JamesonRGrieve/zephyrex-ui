// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI file icons (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { getIconForLanguageExtension, Icons } from './file-icons';

const meta: Meta = {
  title: 'Cult UI/FileIcons',
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj;

export const AllIcons: Story = {
  render: () => (
    <div className='grid grid-cols-6 gap-4'>
      {Object.entries(Icons).map(([name, Icon]) => (
        <figure key={name} className='flex flex-col items-center gap-1 text-xs'>
          <Icon className='size-6' />
          <figcaption>{name}</figcaption>
        </figure>
      ))}
    </div>
  ),
};

export const ByExtension: Story = {
  render: () => (
    <div className='flex gap-4 [&_svg]:size-6'>
      {['json', 'css', 'tsx', 'md'].map((ext) => (
        <span key={ext} className='flex items-center gap-1 text-xs'>
          {getIconForLanguageExtension(ext)} .{ext}
        </span>
      ))}
    </div>
  ),
};
