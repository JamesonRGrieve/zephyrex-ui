// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ColourfulText from './colourful-text';


describe('Aceternity/ColourfulText (vendored, unmodified)', () => {
  it('renders one span per letter of its text', () => {
    const { container } = render(<ColourfulText text='hello' />);
    expect(container.textContent).toBe('hello');
    expect(container.querySelectorAll('span').length).toBe(5);
  });
});
