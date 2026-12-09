// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI Popover (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import {
  PopoverBody,
  PopoverButton,
  PopoverCloseButton,
  PopoverContent,
  PopoverFooter,
  PopoverForm,
  PopoverHeader,
  PopoverLabel,
  PopoverRoot,
  PopoverSubmitButton,
  PopoverTextarea,
  PopoverTrigger,
} from './popover';

const meta: Meta<typeof PopoverRoot> = {
  title: 'Cult UI/Popover',
  component: PopoverRoot,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof PopoverRoot>;

export const NoteForm: Story = {
  render: () => (
    <PopoverRoot>
      <PopoverTrigger>Add note</PopoverTrigger>
      <PopoverContent>
        <PopoverForm onSubmit={() => undefined}>
          <PopoverLabel>Add note</PopoverLabel>
          <PopoverTextarea />
          <PopoverFooter>
            <PopoverCloseButton />
            <PopoverSubmitButton />
          </PopoverFooter>
        </PopoverForm>
      </PopoverContent>
    </PopoverRoot>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Add note' }));
    await expect(await canvas.findByRole('button', { name: 'Submit note' })).toBeInTheDocument();
  },
};

export const Menu: Story = {
  render: () => (
    <PopoverRoot>
      <PopoverTrigger>Actions</PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>Actions</PopoverHeader>
        <PopoverBody>
          <PopoverButton>Rename</PopoverButton>
          <PopoverButton>Duplicate</PopoverButton>
        </PopoverBody>
      </PopoverContent>
    </PopoverRoot>
  ),
};
