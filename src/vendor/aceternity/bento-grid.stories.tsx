// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI BentoGrid (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { BentoGrid, BentoGridItem } from './bento-grid';

const meta: Meta<typeof BentoGrid> = {
  title: 'Aceternity/BentoGrid',
  component: BentoGrid,
  tags: ['autodocs'],
  
  
};
export default meta;
type Story = StoryObj<typeof BentoGrid>;

export const Default: Story = {
  render: () => (
    <BentoGrid className='max-w-4xl'>
      {['Analytics', 'Automation', 'Security'].map((t) => (
        <BentoGridItem key={t} title={t} description={`${t} that scales with you.`} header={<div className='h-24 rounded-lg bg-muted' />} />
      ))}
    </BentoGrid>
  ),
};
