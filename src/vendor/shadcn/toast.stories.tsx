// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored shadcn/ui Toast (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Toast, ToastAction, ToastClose, ToastDescription, ToastProvider, ToastTitle, ToastViewport } from './toast';

const meta: Meta<typeof Toast> = {
  title: 'shadcn/Toast',
  component: Toast,
  tags: ['autodocs'],
  argTypes: { variant: { control: 'radio', options: ['default', 'destructive'] } },
  args: { variant: 'default' },
  render: (args) => (
    <ToastProvider>
      <Toast {...args} open>
        <div className='grid gap-1'>
          <ToastTitle>Scheduled: Catch up</ToastTitle>
          <ToastDescription>Friday, 10:00</ToastDescription>
        </div>
        <ToastAction altText='Undo the change'>Undo</ToastAction>
        <ToastClose />
      </Toast>
      <ToastViewport />
    </ToastProvider>
  ),
};
export default meta;
type Story = StoryObj<typeof Toast>;

export const Default: Story = {};
export const Destructive: Story = { args: { variant: 'destructive' } };
