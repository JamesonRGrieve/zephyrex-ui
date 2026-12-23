// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { PricingTiers, type PricingTier } from './pricing-tiers';

const tiers: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'For side projects.',
    price: { monthly: 12, yearly: 10 },
    cta: { label: 'Start', href: '/start' },
    features: [{ label: 'One project' }],
  },
  {
    id: 'team',
    name: 'Team',
    price: { monthly: 1250, yearly: 1000 },
    featured: true,
    cta: { label: 'Talk to us' },
    featuresLabel: 'Everything in Starter, plus:',
    features: [{ label: 'Unlimited projects' }, { label: 'Roles' }],
  },
];

const card = (name: string) => screen.getByRole('heading', { level: 3, name }).closest('article') as HTMLElement;
const radio = (name: RegExp) => screen.getByRole('radio', { name });

describe('Vengeance UI/PricingTiers (vendored, unmodified)', () => {
  it('renders the default header, three tiers, the enterprise row and yearly prices', () => {
    render(<PricingTiers animateIn={false} />);
    expect(screen.getByText('Pricing')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(/^Choose a plan\s*that fits your needs$/);
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'Essential',
      'Performance',
      'Scale',
      'Enterprise',
    ]);
    expect(radio(/Yearly/)).toHaveAttribute('aria-checked', 'true');
    expect(within(card('Essential')).getByText('$100')).toBeInTheDocument();
    expect(within(card('Scale')).getByText('$1,200')).toBeInTheDocument();
  });

  it('switches billing on click and with the arrow, Home and End keys', async () => {
    const onBillingChange = vi.fn();
    render(<PricingTiers tiers={tiers} enterprise={null} animateIn={false} onBillingChange={onBillingChange} />);
    const group = screen.getByRole('radiogroup', { name: 'Billing period' });
    fireEvent.click(radio(/Monthly/));
    expect(onBillingChange).toHaveBeenLastCalledWith('monthly');
    await waitFor(() => expect(within(card('Team')).getByText('$1,250')).toBeInTheDocument());
    fireEvent.click(radio(/Monthly/)); // already active: not reported again
    expect(onBillingChange).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(group, { key: 'ArrowRight' });
    expect(radio(/Yearly/)).toHaveAttribute('aria-checked', 'true');
    expect(radio(/Yearly/)).toHaveFocus();
    fireEvent.keyDown(group, { key: 'ArrowDown' }); // wraps
    expect(radio(/Monthly/)).toHaveAttribute('aria-checked', 'true');
    fireEvent.keyDown(group, { key: 'End' });
    expect(radio(/Yearly/)).toHaveAttribute('tabindex', '0');
    fireEvent.keyDown(group, { key: 'Home' });
    expect(radio(/Monthly/)).toHaveAttribute('aria-checked', 'true');
    expect(onBillingChange.mock.calls.map(([b]) => b)).toEqual(['monthly', 'yearly', 'monthly', 'yearly', 'monthly']);
  });

  it('formats prices with the currency and locale, and shows the discount chip on Yearly', () => {
    render(<PricingTiers tiers={tiers} enterprise={null} animateIn={false} currency='€' locale='de-DE' yearlyDiscountLabel='-17%' />);
    expect(within(card('Team')).getByText('€1.000')).toBeInTheDocument();
    expect(radio(/Yearly/)).toHaveTextContent('-17%');
  });

  it('renders CTAs as links or buttons, and the optional features label', () => {
    const onClick = vi.fn();
    const withHandler = tiers.map((t) => (t.id === 'team' ? { ...t, cta: { label: 'Talk to us', onClick } } : t));
    render(<PricingTiers tiers={withHandler} enterprise={null} animateIn={false} />);
    expect(within(card('Starter')).getByRole('link', { name: 'Start' })).toHaveAttribute('href', '/start');
    fireEvent.click(within(card('Team')).getByRole('button', { name: 'Talk to us' }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(within(card('Team')).getByText('Everything in Starter, plus:')).toBeInTheDocument();
    expect(within(card('Team')).getAllByRole('listitem')).toHaveLength(2);
  });

  it('drops the billing switch when every price is a fixed label, and can drop the header', () => {
    const fixed: PricingTier[] = [{ ...(tiers[0] as PricingTier), price: 'Free' }];
    render(<PricingTiers tiers={fixed} enterprise={null} badge={null} title={null} description={null} animateIn={false} />);
    expect(screen.queryByRole('radiogroup')).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 2 })).not.toBeInTheDocument();
    expect(within(card('Starter')).getByText('Free')).toBeInTheDocument();
  });
});
