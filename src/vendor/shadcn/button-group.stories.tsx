// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored shadcn/ui ButtonGroup (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './button';
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from './button-group';

const meta: Meta<typeof ButtonGroup> = {
  title: 'shadcn/ButtonGroup',
  component: ButtonGroup,
  tags: ['autodocs'],
  argTypes: { orientation: { control: 'radio', options: ['horizontal', 'vertical'] } },
  args: { orientation: 'horizontal' },
  render: (args) => (
    <ButtonGroup {...args} aria-label='Text formatting'>
      <Button variant='outline'>Bold</Button>
      <Button variant='outline'>Italic</Button>
      <ButtonGroupSeparator />
      <ButtonGroupText>3 selected</ButtonGroupText>
    </ButtonGroup>
  ),
};
export default meta;
type Story = StoryObj<typeof ButtonGroup>;

export const Horizontal: Story = {};
export const Vertical: Story = { args: { orientation: 'vertical' } };
