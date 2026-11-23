// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored shadcn/ui Item (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './button';
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemSeparator, ItemTitle } from './item';

const meta: Meta<typeof Item> = {
  title: 'shadcn/Item',
  component: Item,
  tags: ['autodocs'],
  argTypes: { variant: { control: 'radio', options: ['default', 'outline', 'muted'] } },
  args: { variant: 'outline' },
  render: (args) => (
    <ItemGroup className='w-96'>
      <Item {...args}>
        <ItemMedia variant='icon'>★</ItemMedia>
        <ItemContent>
          <ItemTitle>Two-factor authentication</ItemTitle>
          <ItemDescription>Verify with a code from your phone.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size='sm'>Enable</Button>
        </ItemActions>
      </Item>
      <ItemSeparator />
      <Item {...args}>
        <ItemContent>
          <ItemTitle>Passkeys</ItemTitle>
        </ItemContent>
      </Item>
    </ItemGroup>
  ),
};
export default meta;
type Story = StoryObj<typeof Item>;

export const Outline: Story = {};
export const Muted: Story = { args: { variant: 'muted' } };
