// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI PricingTiers (MIT), unmodified. The upstream
// default tiers reproduce another product's pricing copy, so these stories pass their own.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';
import { PricingTiers, type PricingTier, type PricingTiersEnterprise } from './pricing-tiers';

const tiers: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'For personal sites and prototypes.',
    price: { monthly: 12, yearly: 10 },
    cta: { label: 'Start free trial' },
    featuresLabel: 'Includes:',
    features: [
      { label: <><b>3</b> projects</> },
      { label: 'Every component and block' },
      { label: 'Community support' },
    ],
  },
  {
    id: 'team',
    name: 'Team',
    description: 'For product teams shipping weekly.',
    price: { monthly: 49, yearly: 39 },
    featured: true,
    cta: { label: 'Start free trial' },
    featuresLabel: 'Everything in Starter, plus:',
    features: [
      { label: <><b>Unlimited</b> projects</> },
      { label: 'Shared design tokens' },
      { label: 'Priority support' },
    ],
  },
  {
    id: 'studio',
    name: 'Studio',
    description: 'For agencies with many clients.',
    price: { monthly: 149, yearly: 119 },
    cta: { label: 'Start free trial' },
    featuresLabel: 'Everything in Team, plus:',
    features: [{ label: 'Client workspaces' }, { label: 'White-label exports' }],
  },
];

const enterprise: PricingTiersEnterprise = {
  name: 'Enterprise',
  description: 'Custom terms, SSO and an SLA.',
  cta: { label: 'Contact sales' },
  featuresLabel: 'Everything in Studio, plus:',
  features: [{ label: 'SAML SSO' }, { label: 'Audit log export' }, { label: 'Dedicated support' }],
};

const meta: Meta<typeof PricingTiers> = {
  title: 'Vengeance UI/PricingTiers',
  component: PricingTiers,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  argTypes: { defaultBilling: { control: 'inline-radio', options: ['monthly', 'yearly'] } },
  args: { tiers, enterprise, defaultBilling: 'yearly', onBillingChange: fn() },
};
export default meta;

type Story = StoryObj<typeof PricingTiers>;

export const Default: Story = {};

export const Monthly: Story = { args: { defaultBilling: 'monthly' } };

export const TwoTiers: Story = { args: { tiers: tiers.slice(0, 2), enterprise: null } };

export const SwitchBilling: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('radio', { name: 'Monthly' }));
    await expect(args.onBillingChange).toHaveBeenCalledWith('monthly');
  },
};
