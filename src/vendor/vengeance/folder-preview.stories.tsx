// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI FolderPreview (MIT), unmodified. Hover a folder to
// fan out its previews. Upstream's default avatars (/folder-preview/user*.svg) are not
// shipped, so these stories pass their own images.
import type { Meta, StoryObj } from '@storybook/react';
import { FolderPreview, type FolderVariant } from './folder-preview';

const avatar = (fill: string, letter: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${fill}"/><text x="32" y="42" font-size="28" text-anchor="middle" fill="white" font-family="sans-serif">${letter}</text></svg>`,
  )}`;

const images = [
  avatar('#7c3aed', 'A'),
  avatar('#0ea5e9', 'B'),
  avatar('#f97316', 'C'),
  avatar('#10b981', 'D'),
  avatar('#e11d48', 'E'),
];

const variants: FolderVariant[] = ['devi', 'rudras', 'ardra', 'shakti', 'kubera', 'hari', 'ravi', 'durga', 'nandi'];

const meta: Meta<typeof FolderPreview> = {
  title: 'Vengeance UI/FolderPreview',
  component: FolderPreview,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    variant: { control: 'select', options: variants },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
  args: { variant: 'devi', size: 'lg', images, label: 'Team' },
};
export default meta;

type Story = StoryObj<typeof FolderPreview>;

export const Default: Story = {};

export const Files: Story = { args: { variant: 'durga', label: 'Project' } };

export const AllVariants: Story = {
  render: (args) => (
    <div className='grid grid-cols-3 gap-16 p-16'>
      {variants.map((variant) => (
        <FolderPreview key={variant} {...args} variant={variant} label={variant} />
      ))}
    </div>
  ),
};
