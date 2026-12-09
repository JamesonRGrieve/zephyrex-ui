// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI HaloToast (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { PolishedToaster, PolishedToastSurface, showPolishedToast } from './halo-toast';

const meta: Meta<typeof PolishedToastSurface> = {
  title: 'Cult UI/HaloToast',
  component: PolishedToastSurface,
  tags: ['autodocs'],
  args: { title: 'Changes saved', description: 'Your profile is up to date.' },
  argTypes: { rimVariant: { control: 'inline-radio', options: ['default', 'success', 'destructive'] } },
  decorators: [
    (Story) => (
      <div className='w-[360px]'>
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof PolishedToastSurface>;

export const Surface: Story = {};
export const Success: Story = { args: { rimVariant: 'success', title: 'Deployed', description: 'main is live.' } };
export const Destructive: Story = { args: { rimVariant: 'destructive', politeness: 'alert', title: 'Build failed', description: 'Check the logs.' } };
export const Opaque: Story = { args: { translucent: false } };

export const WithToaster: Story = {
  render: () => (
    <>
      <PolishedToaster />
      <button type='button' className='rounded border px-3 py-1' onClick={() => showPolishedToast({ title: 'Invite sent', description: 'They will get an email shortly.', rimVariant: 'success' })}>
        Show toast
      </button>
    </>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Show toast' }));
    await expect(await within(canvasElement.ownerDocument.body).findByRole('group', { name: 'Notification' })).toBeInTheDocument();
  },
};
