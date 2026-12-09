// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI FloatingPanel (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import {
  FloatingPanelBody,
  FloatingPanelButton,
  FloatingPanelCloseButton,
  FloatingPanelContent,
  FloatingPanelFooter,
  FloatingPanelForm,
  FloatingPanelHeader,
  FloatingPanelLabel,
  FloatingPanelRoot,
  FloatingPanelSubmitButton,
  FloatingPanelTextarea,
  FloatingPanelTrigger,
} from './floating-panel';

const meta: Meta<typeof FloatingPanelRoot> = {
  title: 'Cult UI/FloatingPanel',
  component: FloatingPanelRoot,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof FloatingPanelRoot>;

export const NoteForm: Story = {
  render: () => (
    <FloatingPanelRoot>
      <FloatingPanelTrigger title='Add note'>Add note</FloatingPanelTrigger>
      <FloatingPanelContent className='w-80'>
        <FloatingPanelForm onSubmit={() => undefined}>
          <FloatingPanelBody>
            <FloatingPanelLabel htmlFor='note'>Note</FloatingPanelLabel>
            <FloatingPanelTextarea id='note' className='min-h-24' />
          </FloatingPanelBody>
          <FloatingPanelFooter>
            <FloatingPanelCloseButton />
            <FloatingPanelSubmitButton />
          </FloatingPanelFooter>
        </FloatingPanelForm>
      </FloatingPanelContent>
    </FloatingPanelRoot>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Add note' }));
    await expect(await canvas.findByRole('dialog', { name: 'Add note' })).toBeInTheDocument();
  },
};

export const ActionMenu: Story = {
  render: () => (
    <FloatingPanelRoot>
      <FloatingPanelTrigger title='Quick actions'>Actions</FloatingPanelTrigger>
      <FloatingPanelContent className='w-56'>
        <FloatingPanelHeader>Quick actions</FloatingPanelHeader>
        <FloatingPanelBody>
          <FloatingPanelButton>Duplicate</FloatingPanelButton>
          <FloatingPanelButton>Archive</FloatingPanelButton>
        </FloatingPanelBody>
      </FloatingPanelContent>
    </FloatingPanelRoot>
  ),
};
