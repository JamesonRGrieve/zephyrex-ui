// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI PopoverForm (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { type SyntheticEvent, useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import { PopoverForm, PopoverFormButton, PopoverFormSeparator } from './popover-form';

function FeedbackDemo({ showCloseButton = false }: { showCloseButton?: boolean }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const submit = (event: SyntheticEvent) => {
    event.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 800);
  };
  return (
    <PopoverForm
      title='Feedback'
      open={open}
      setOpen={setOpen}
      showSuccess={sent}
      showCloseButton={showCloseButton}
      openChild={
        <form onSubmit={submit} className='flex h-full flex-col'>
          <textarea aria-label='Feedback' className='h-full resize-none rounded-t-lg p-3 text-sm outline-none' placeholder='Tell us what you think' />
          <div className='relative flex h-12 items-center px-[10px]'>
            <PopoverFormSeparator />
            <PopoverFormButton loading={loading} text='Send' />
          </div>
        </form>
      }
    />
  );
}

const meta: Meta<typeof PopoverForm> = {
  title: 'Cult UI/PopoverForm',
  component: PopoverForm,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof PopoverForm>;

export const Default: Story = {
  render: () => <FeedbackDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Feedback' }));
    await expect(await canvas.findByRole('textbox', { name: 'Feedback' })).toBeInTheDocument();
  },
};
export const WithCloseButton: Story = { render: () => <FeedbackDemo showCloseButton /> };
