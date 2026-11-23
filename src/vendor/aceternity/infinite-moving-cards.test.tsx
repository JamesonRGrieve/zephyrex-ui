// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { InfiniteMovingCards } from './infinite-moving-cards';


describe('Aceternity/InfiniteMovingCards (vendored, unmodified)', () => {
  it('renders a quote card per item', () => {
    render(<InfiniteMovingCards items={[{ quote: 'great', name: 'Ana', title: 'CTO' }, { quote: 'fast', name: 'Ben', title: 'Dev' }]} />);
    expect(screen.getAllByText('great').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Ana').length).toBeGreaterThanOrEqual(1);
  });

  it('merges a className', () => {
    const { container } = render(<InfiniteMovingCards items={[{ quote: 'q', name: 'n', title: 't' }]} className='imc-x' />);
    expect(container.querySelector('.imc-x')).not.toBeNull();
  });
});
