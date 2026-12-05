// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI DirectionAwareTabs (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { DirectionAwareTabs } from './direction-aware-tabs';

const TABS = [
  { id: 0, label: 'Account', content: <div className='rounded-lg border p-6'>Account settings</div> },
  { id: 1, label: 'Billing', content: <div className='rounded-lg border p-6'>Billing details and invoices</div> },
  { id: 2, label: 'Team', content: <div className='rounded-lg border p-6'>Team members</div> },
];

const meta: Meta<typeof DirectionAwareTabs> = {
  title: 'Cult UI/DirectionAwareTabs',
  component: DirectionAwareTabs,
  tags: ['autodocs'],
  args: { tabs: TABS },
};
export default meta;
type Story = StoryObj<typeof DirectionAwareTabs>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Team' }));
    await expect(await canvas.findByText('Team members')).toBeInTheDocument();
  },
};
export const Squared: Story = { args: { rounded: 'rounded-lg', roundedInner: 'rounded-md' } };
