// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Macbook Scroll (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { sampleImage } from './samples.fixture';
import { MacbookScroll } from './macbook-scroll';

const meta: Meta<typeof MacbookScroll> = {
  title: 'Aceternity/MacbookScroll',
  component: MacbookScroll,
  tags: ['autodocs'],
  args: { src: sampleImage(7, 'Screen'), showGradient: false },
  render: (args) => (
    <div className='w-full overflow-hidden bg-white dark:bg-[#0B0B0F]'>
      <MacbookScroll {...args} />
    </div>
  ),
};
export default meta;
type Story = StoryObj<typeof MacbookScroll>;

export const Default: Story = {};
export const WithTitleAndBadge: Story = {
  args: { title: <span>Scroll to open the lid</span>, badge: <span className='rounded-full bg-black px-2 py-1 text-xs text-white'>New</span>, showGradient: true },
};
