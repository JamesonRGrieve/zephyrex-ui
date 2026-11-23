// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StickyScroll } from './sticky-scroll-reveal';


describe('Aceternity/StickyScrollReveal (vendored, unmodified)', () => {
  it('lists each section title and description', () => {
    render(<StickyScroll content={[{ title: 'First', description: 'one' }, { title: 'Second', description: 'two' }]} />);
    expect(screen.getByRole('heading', { name: 'First' })).toBeInTheDocument();
    expect(screen.getByText('two')).toBeInTheDocument();
  });
});
