// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI PricingSection (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';
import { PricingSection } from './pricing-section';

const meta: Meta<typeof PricingSection> = {
  title: 'Vengeance UI/PricingSection',
  component: PricingSection,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  argTypes: {
    defaultBilling: { control: 'inline-radio', options: ['monthly', 'annually'] },
  },
  args: { onBillingChange: fn() },
};
export default meta;

type Story = StoryObj<typeof PricingSection>;

export const Default: Story = {};

export const AnnualWithDiscount: Story = { args: { defaultBilling: 'annually', annualDiscountLabel: '-20%' } };

export const Dark: Story = {
  decorators: [
    (Story) => (
      <div className='dark'>
        <Story />
      </div>
    ),
  ],
};

export const SwitchToAnnual: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('radio', { name: 'Bill Annually' }));
    await expect(args.onBillingChange).toHaveBeenCalledWith('annually');
    await expect(canvas.getByText('64')).toBeVisible();
  },
};
