// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI ContainerScrollAnimation (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { ContainerScroll } from './container-scroll-animation';

const meta: Meta<typeof ContainerScroll> = {
  title: 'Aceternity/ContainerScrollAnimation',
  component: ContainerScroll,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  
};
export default meta;
type Story = StoryObj<typeof ContainerScroll>;

export const Default: Story = {
  render: () => (
    <ContainerScroll titleComponent={<h2 className='text-4xl font-bold'>Scroll to unfold</h2>}>
      <div className='flex size-full items-center justify-center bg-muted'>Product shot</div>
    </ContainerScroll>
  ),
};
