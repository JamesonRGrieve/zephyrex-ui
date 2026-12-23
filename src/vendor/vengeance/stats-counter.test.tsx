// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { restoreStubs, stubIntersectionObserver } from '../../../tests/vendor-stubs';
import StatsCounter from './stats-counter';

describe('Vengeance UI/StatsCounter (vendored, unmodified)', () => {
  beforeEach(() => {
    stubIntersectionObserver();
  });
  afterEach(() => {
    restoreStubs();
  });

  it('counts up to the value with prefix, suffix and fixed decimals once in view', async () => {
    render(<StatsCounter value={42.5} decimals={2} prefix='$' suffix='k' duration={0.05} />);
    const counter = screen.getByText(/^\$[\d.]+k$/);
    expect(counter).toHaveClass('tabular-nums');
    await waitFor(() => expect(counter).toHaveTextContent('$42.50k'));
  });

  it('shows whole numbers by default', async () => {
    render(<StatsCounter value={7} duration={0.05} className='text-4xl' />);
    const counter = screen.getByText(/^\d+$/);
    expect(counter).toHaveClass('text-4xl');
    await waitFor(() => expect(counter).toHaveTextContent(/^7$/));
  });
});
