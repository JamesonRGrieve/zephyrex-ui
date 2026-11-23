// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored shadcn/ui InputGroup (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText } from './input-group';

const meta: Meta<typeof InputGroup> = { title: 'shadcn/InputGroup', component: InputGroup, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof InputGroup>;

export const Search: Story = {
  render: () => (
    <InputGroup className='w-80'>
      <InputGroupInput placeholder='Search…' aria-label='Search' />
      <InputGroupAddon align='inline-end'>
        <InputGroupButton>Go</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
};

export const WithPrefix: Story = {
  render: () => (
    <InputGroup className='w-80'>
      <InputGroupAddon>
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput placeholder='example.com' aria-label='Domain' />
    </InputGroup>
  ),
};
