// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored shadcn/ui ToggleGroup (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { ToggleGroup, ToggleGroupItem } from './toggle-group';

const meta: Meta<typeof ToggleGroup> = { title: 'shadcn/ToggleGroup', component: ToggleGroup, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof ToggleGroup>;

const Items = () => (
  <>
    <ToggleGroupItem value='left' aria-label='Align left'>
      L
    </ToggleGroupItem>
    <ToggleGroupItem value='center' aria-label='Align center'>
      C
    </ToggleGroupItem>
    <ToggleGroupItem value='right' aria-label='Align right'>
      R
    </ToggleGroupItem>
  </>
);

export const Single: Story = {
  render: () => (
    <ToggleGroup type='single' defaultValue='center'>
      <Items />
    </ToggleGroup>
  ),
};
export const MultipleOutline: Story = {
  render: () => (
    <ToggleGroup type='multiple' variant='outline'>
      <Items />
    </ToggleGroup>
  ),
};
