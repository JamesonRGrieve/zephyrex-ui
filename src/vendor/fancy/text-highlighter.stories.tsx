// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy TextHighlighter (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import TextHighlighter from './text-highlighter';

const meta: Meta<typeof TextHighlighter> = {
  title: 'Fancy/TextHighlighter',
  component: TextHighlighter,
  tags: ['autodocs'],
  argTypes: {
    triggerType: { control: 'radio', options: ['hover', 'inView', 'auto', 'ref'] },
    direction: { control: 'radio', options: ['ltr', 'rtl', 'ttb', 'btt'] },
    highlightColor: { control: 'color' },
  },
  args: { children: 'Highlight this phrase', triggerType: 'hover', direction: 'ltr', highlightColor: 'hsl(265, 90%, 85%)' },
  decorators: [(Story) => <div className='text-3xl font-semibold text-foreground'><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof TextHighlighter>;

export const OnHover: Story = {};
export const Auto: Story = { args: { triggerType: 'auto', direction: 'ttb' } };
