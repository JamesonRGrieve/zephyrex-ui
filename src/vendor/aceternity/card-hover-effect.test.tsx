// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HoverEffect } from './card-hover-effect';


describe('Aceternity/CardHoverEffect (vendored, unmodified)', () => {
  it('renders a linked card per item', () => {
    render(<HoverEffect items={[{ title: 'One', description: 'first', link: '/1' }, { title: 'Two', description: 'second', link: '/2' }]} />);
    const links = screen.getAllByRole('link');
    expect(links.map((a) => a.getAttribute('href'))).toEqual(['/1', '/2']);
    expect(screen.getByText('first')).toBeInTheDocument();
    expect(() => fireEvent.mouseEnter(links[0] as HTMLElement)).not.toThrow();
  });
});
