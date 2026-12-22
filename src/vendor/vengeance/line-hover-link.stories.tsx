// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI LineHoverLink (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { LineHoverLink, type LineHoverVariant } from './line-hover-link';

const VARIANTS: LineHoverVariant[] = [
  'slide',
  'double',
  'grow',
  'strike',
  'fade',
  'pulse',
  'swap',
  'sweep',
  'bounce',
  'arc',
  'scribble',
];

const meta: Meta<typeof LineHoverLink> = {
  title: 'Vengeance UI/LineHoverLink',
  component: LineHoverLink,
  tags: ['autodocs'],
  argTypes: { variant: { control: 'select', options: VARIANTS }, children: { control: 'text' } },
  args: { variant: 'slide', children: 'Learn more', href: '#' },
  decorators: [(Story) => <div className='p-10 text-lg'>{Story()}</div>],
};
export default meta;

type Story = StoryObj<typeof LineHoverLink>;

export const Default: Story = {};

export const AllVariants: Story = {
  render: () => (
    <div className='grid grid-cols-3 gap-8'>
      {VARIANTS.map((variant) => (
        <LineHoverLink key={variant} href='#' variant={variant}>
          {variant}
        </LineHoverLink>
      ))}
    </div>
  ),
};
