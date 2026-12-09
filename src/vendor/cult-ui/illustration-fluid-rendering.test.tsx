// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  FluidRendering,
  FluidRenderingBigCommerceIcon,
  FluidRenderingContentfulIcon,
  FluidRenderingShopifyIcon,
  FluidRenderingStoreIcon,
} from './illustration-fluid-rendering';

const LABELS = ['Shopify', 'BigCommerce', 'Contentful', 'Vercel Store'];
const ICON_SLOTS = ['shopify-icon', 'big-commerce-icon', 'contentful-icon', 'store-icon'];
const icon = (container: HTMLElement, name: string) => container.querySelector(`[data-slot="fluid-rendering-${name}"]`);

describe('Cult UI/IllustrationFluidRendering (vendored, unmodified)', () => {
  it('draws a titled 448 x 195 flow to four labelled destinations', () => {
    const { container } = render(<FluidRendering className='extra' aria-label='flow' />);
    const svg = container.querySelector('svg[data-slot="fluid-rendering"]');
    expect(svg).toHaveClass('extra');
    expect(svg).toHaveAttribute('aria-label', 'flow');
    expect(svg).toHaveAttribute('width', '448');
    expect(svg).toHaveAttribute('viewBox', '0 0 448 195');
    expect(screen.getByTitle('Fluid rendering flow illustration')).toBeInTheDocument();
    for (const label of LABELS) {
      expect(screen.getByText(label)).toHaveAttribute('fill', 'var(--muted-foreground)');
    }
    expect(icon(container, 'shopify-icon')).toHaveAttribute('fill', '#95BF47');
    expect(icon(container, 'contentful-icon')).toHaveAttribute('fill', '#00A1E0');
    expect(icon(container, 'big-commerce-icon')).toHaveAttribute('fill', 'var(--card-foreground)');
    expect(icon(container, 'store-icon')).toHaveAttribute('fill', 'var(--muted-foreground)');
    expect(container.querySelectorAll('[stroke-dasharray="3.24 3.24"]').length).toBeGreaterThanOrEqual(2);
  });

  it('wires its shadow filter and image mask to ids unique to each instance', () => {
    const { container } = render(
      <>
        <FluidRendering />
        <FluidRendering />
      </>,
    );
    const [first, second] = container.querySelectorAll('svg[data-slot="fluid-rendering"]');
    const filterId = first?.querySelector('filter')?.id;
    const maskId = first?.querySelector('mask')?.id;
    expect(first?.querySelector('[data-slot="fluid-rendering-shadow-layer"]')).toHaveAttribute('filter', `url(#${filterId})`);
    expect(first?.querySelector(`g[mask="url(#${maskId})"]`)).not.toBeNull();
    expect(second?.querySelector('filter')?.id).not.toBe(filterId);
    expect(second?.querySelector('mask')?.id).not.toBe(maskId);
  });

  it('takes its colours and size from props', () => {
    const { container } = render(
      <FluidRendering
        width={896}
        height={390}
        lineColorTeal='#010101'
        lineColorBlue='#020202'
        lineColorOrange='#030303'
        lineColorRed='#040404'
        mutedTextColor='#555'
        logoColor='#666'
        browserDotColor='#777'
      />,
    );
    expect(container.querySelector('svg')).toHaveAttribute('height', '390');
    for (const colour of ['#010101', '#020202', '#030303', '#040404']) {
      expect(container.querySelectorAll(`[stroke="${colour}"]`)).toHaveLength(1);
    }
    expect(screen.getByText('Shopify')).toHaveAttribute('fill', '#555');
    expect(icon(container, 'big-commerce-icon')).toHaveAttribute('fill', '#666');
    expect(container.querySelectorAll('circle[fill="#777"]')).toHaveLength(3);
  });

  it('swaps each destination icon for a custom one, keeping the labels', () => {
    const { container } = render(
      <FluidRendering
        topIcon={<circle data-testid='top' r='4' />}
        upperMidIcon={<circle data-testid='upper' r='4' />}
        lowerMidIcon={<circle data-testid='lower' r='4' />}
        bottomIcon={<circle data-testid='bottom' r='4' />}
      />,
    );
    for (const slot of ICON_SLOTS) {
      expect(icon(container, slot)).toBeNull();
    }
    const custom = [...container.querySelectorAll('[data-slot="fluid-rendering-card-icon-custom"]')];
    expect(custom.map((group) => group.getAttribute('transform'))).toEqual([
      'translate(321 167)',
      'translate(321 117)',
      'translate(321 62)',
      'translate(318 7)',
    ]);
    expect(custom.map((group) => group.firstElementChild?.getAttribute('data-testid'))).toEqual(['bottom', 'lower', 'upper', 'top']);
    for (const label of LABELS) {
      expect(screen.getByText(label)).toBeInTheDocument();
    }
  });

  it('exports its brand marks as paths that pass props through', () => {
    const { container } = render(
      <svg>
        <FluidRenderingShopifyIcon fill='#1' />
        <FluidRenderingBigCommerceIcon fill='#2' />
        <FluidRenderingContentfulIcon fill='#3' />
        <FluidRenderingStoreIcon fill='#4' />
      </svg>,
    );
    expect(ICON_SLOTS.map((slot) => icon(container, slot)?.getAttribute('fill'))).toEqual(['#1', '#2', '#3', '#4']);
    expect(icon(container, 'contentful-icon')).toHaveAttribute('fill-rule', 'evenodd');
    for (const slot of ICON_SLOTS) {
      expect(icon(container, slot)?.getAttribute('d')).toMatch(/^M/);
    }
  });
});
