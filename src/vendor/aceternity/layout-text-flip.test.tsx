// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LayoutTextFlip } from './layout-text-flip';


describe('Aceternity/LayoutTextFlip (vendored, unmodified)', () => {
  it('renders the fixed text and the first word', () => {
    render(<LayoutTextFlip text='Welcome to' words={['Zephyrex', 'Motion']} />);
    expect(screen.getByText('Welcome to')).toBeInTheDocument();
    expect(screen.getByText('Zephyrex')).toBeInTheDocument();
  });
});
