// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { DEFAULT_PRICING_PLANS, PricingSection, type PricingPlan } from './pricing-section';

const card = (name: string) => screen.getByRole('heading', { name }).parentElement as HTMLElement;
const radio = (name: string | RegExp) => screen.getByRole('radio', { name });

describe('Vengeance UI/PricingSection (vendored, unmodified)', () => {
  it('renders the header and one card per default plan, monthly first', () => {
    render(<PricingSection />);
    expect(screen.getByRole('heading', { level: 2, name: 'Plans and Pricing' })).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'Free Plan',
      'Pro Plan',
      'Advance Plan',
    ]);
    expect(radio('Bill Monthly')).toHaveAttribute('aria-checked', 'true');
    expect(radio('Bill Annually')).toHaveAttribute('aria-checked', 'false');
    expect(within(card('Pro Plan')).getByText('80')).toBeInTheDocument();
    expect(within(card('Advance Plan')).getByText('Custom')).toBeInTheDocument();
    expect(screen.getByText('Popular')).toBeInTheDocument();
    expect(within(screen.getByRole('list', { name: 'Pro Plan features' })).getAllByRole('listitem')).toHaveLength(6);
  });

  it('switches to annual prices and reports the change', async () => {
    const onBillingChange = vi.fn();
    render(<PricingSection onBillingChange={onBillingChange} annualDiscountLabel='-20%' />);
    expect(screen.getByText('-20%')).toBeInTheDocument();
    fireEvent.click(radio(/Bill Annually/));
    expect(onBillingChange).toHaveBeenCalledWith('annually');
    expect(radio(/Bill Annually/)).toHaveAttribute('aria-checked', 'true');
    expect(within(card('Pro Plan')).getByText('64')).toBeInTheDocument();
    await waitFor(() => expect(within(card('Pro Plan')).queryByText('80')).not.toBeInTheDocument());
  });

  it('moves between cycles with the arrow, Home and End keys (roving focus)', () => {
    render(<PricingSection />);
    const group = screen.getByRole('radiogroup', { name: 'Billing cycle' });
    expect(radio('Bill Monthly')).toHaveAttribute('tabindex', '0');
    expect(radio('Bill Annually')).toHaveAttribute('tabindex', '-1');

    fireEvent.keyDown(group, { key: 'ArrowRight' });
    expect(radio('Bill Annually')).toHaveAttribute('aria-checked', 'true');
    expect(radio('Bill Annually')).toHaveFocus();
    fireEvent.keyDown(group, { key: 'ArrowRight' }); // wraps around
    expect(radio('Bill Monthly')).toHaveAttribute('aria-checked', 'true');
    fireEvent.keyDown(group, { key: 'End' });
    expect(radio('Bill Annually')).toHaveAttribute('aria-checked', 'true');
    fireEvent.keyDown(group, { key: 'Home' });
    expect(radio('Bill Monthly')).toHaveAttribute('aria-checked', 'true');
    fireEvent.keyDown(group, { key: 'Enter' }); // ignored
    expect(radio('Bill Monthly')).toHaveAttribute('aria-checked', 'true');
  });

  it('stays on the controlled cycle and only reports clicks', () => {
    const onBillingChange = vi.fn();
    render(<PricingSection billing='annually' onBillingChange={onBillingChange} />);
    fireEvent.click(radio('Bill Monthly'));
    expect(onBillingChange).toHaveBeenCalledWith('monthly');
    expect(radio('Bill Annually')).toHaveAttribute('aria-checked', 'true');
  });

  it('renders each plan CTA as a link when it has an href, otherwise a button', () => {
    const onClick = vi.fn();
    const plans: PricingPlan[] = [
      { ...(DEFAULT_PRICING_PLANS[0] as PricingPlan), cta: { label: 'Sign up', href: '/signup' } },
      { ...(DEFAULT_PRICING_PLANS[1] as PricingPlan), cta: { label: 'Talk to us', onClick } },
    ];
    render(<PricingSection plans={plans} currency='€' periodLabel='/mo' footnote={null} />);
    expect(screen.getByRole('link', { name: 'Sign up' })).toHaveAttribute('href', '/signup');
    fireEvent.click(screen.getByRole('button', { name: 'Talk to us' }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(within(card('Pro Plan')).getByText('€')).toBeInTheDocument();
    expect(within(card('Pro Plan')).getByText('/mo')).toBeInTheDocument();
    expect(screen.queryByText(/No credit card needed/)).not.toBeInTheDocument();
  });
});
