// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI ScrollProgress (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { ScrollProgress } from './scroll-progress';

const meta: Meta<typeof ScrollProgress> = {
  title: 'Magic UI/ScrollProgress',
  component: ScrollProgress,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  argTypes: { className: { control: 'text' } },
};
export default meta;

type Story = StoryObj<typeof ScrollProgress>;

const LongPage = () => (
  <div className='space-y-6 p-8'>
    {Array.from({ length: 30 }, (_, i) => (
      <p key={i} className='text-muted-foreground'>
        Scroll the page to fill the bar at the top. Paragraph {i + 1}.
      </p>
    ))}
  </div>
);

export const Default: Story = {
  render: (args) => (
    <>
      <ScrollProgress {...args} />
      <LongPage />
    </>
  ),
};

export const Thick: Story = {
  args: { className: 'h-1' },
  render: Default.render,
};
