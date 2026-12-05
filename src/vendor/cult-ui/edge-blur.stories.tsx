// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI EdgeBlur (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { BottomBlur, EdgeBlur, TopBlur } from './edge-blur';

const meta: Meta<typeof EdgeBlur> = {
  title: 'Cult UI/EdgeBlur',
  component: EdgeBlur,
  tags: ['autodocs'],
  argTypes: { position: { control: 'radio', options: ['top', 'bottom'] } },
  decorators: [
    (Story) => (
      <div className='h-[300px] overflow-auto'>
        {Array.from({ length: 30 }, (_, i) => (
          <p key={i}>Scrolling line {i + 1}</p>
        ))}
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof EdgeBlur>;

export const Bottom: Story = {};
export const Top: Story = { args: { position: 'top', height: 120 } };
export const Both: Story = {
  render: () => (
    <>
      <TopBlur />
      <BottomBlur height={100} />
    </>
  ),
};
