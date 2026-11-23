// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EvervaultCard, generateRandomString } from './evervault-card';

describe('Aceternity/EvervaultCard (vendored, unmodified)', () => {
  it('generates random strings of the requested length', () => {
    expect(generateRandomString(12)).toHaveLength(12);
    expect(generateRandomString(5)).not.toBe(generateRandomString(5));
  });

  it('renders its text and survives pointer movement', () => {
    const { container } = render(<EvervaultCard text='secret' className='ev-x' />);
    expect(screen.getByText('secret')).toBeInTheDocument();
    const root = container.querySelector('.ev-x') as HTMLElement;
    expect(() => fireEvent.mouseMove(root.firstElementChild as HTMLElement, { clientX: 5, clientY: 5 })).not.toThrow();
  });
});
