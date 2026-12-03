// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Dotted Glow Background (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { DottedGlowBackground } from './dotted-glow-background';

const meta: Meta<typeof DottedGlowBackground> = {
  title: 'Aceternity/DottedGlowBackground',
  component: DottedGlowBackground,
  tags: ['autodocs'],
  args: { className: 'pointer-events-none mask-radial-to-90% mask-radial-at-center', opacity: 1, gap: 10, radius: 1.6 },
  render: (args) => (
    <div className='relative h-[400px] w-full overflow-hidden rounded-md border'>
      <DottedGlowBackground {...args} />
    </div>
  ),
};
export default meta;
type Story = StoryObj<typeof DottedGlowBackground>;

export const Default: Story = {};
export const Colored: Story = { args: { color: 'rgba(168, 85, 247, 0.7)', glowColor: 'rgba(168, 85, 247, 0.9)', speedScale: 2 } };
