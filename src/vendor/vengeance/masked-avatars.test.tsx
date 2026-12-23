// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MaskedAvatars } from './masked-avatars';

const people = [
  { avatar: '/ada.png', name: 'Ada' },
  { avatar: '/bo.png', name: 'Bo' },
  { avatar: '/cy.png', name: 'Cy' },
];

// The letters of a name ride a ring above its avatar; they show only while it is hovered.
const ringLetters = (item: HTMLElement) => [...item.querySelectorAll<HTMLElement>('.name span')];

describe('Vengeance UI/MaskedAvatars (vendored, unmodified)', () => {
  it('lists one focusable, labelled avatar per person inside a labelled group', () => {
    render(<MaskedAvatars avatars={people} className='mx-auto' />);
    const group = screen.getByRole('group', { name: 'Animated avatar group' });
    expect(group).toHaveClass('mx-auto');
    const items = screen.getAllByRole('listitem');
    expect(items.map((i) => i.getAttribute('aria-label'))).toEqual(['Avatar of Ada', 'Avatar of Bo', 'Avatar of Cy']);
    expect(items[0]).toHaveAttribute('tabindex', '0');
    // earlier avatars stack on top
    expect(items.map((i) => i.style.zIndex)).toEqual(['3', '2', '1']);
    // the masked frame itself is the named image
    expect(screen.getAllByRole('img', { name: 'Bo' })[0]?.tagName).toBe('SPAN');
  });

  it('spells the name on its ring while hovered or focused', () => {
    render(<MaskedAvatars avatars={people} />);
    const [, bo] = screen.getAllByRole('listitem') as [HTMLElement, HTMLElement];
    expect(ringLetters(bo).map((s) => s.textContent)).toEqual(['B', 'o']);
    expect(ringLetters(bo).every((s) => s.style.opacity === '0')).toBe(true);
    expect(ringLetters(bo)[0]?.style.filter).toBe('blur(4px)');

    fireEvent.mouseEnter(bo);
    expect(ringLetters(bo).every((s) => s.style.opacity === '1')).toBe(true);
    fireEvent.mouseLeave(bo);
    expect(ringLetters(bo)[0]?.style.opacity).toBe('0');

    fireEvent.focus(bo);
    expect(ringLetters(bo)[0]?.style.opacity).toBe('1');
    fireEvent.blur(bo);
    expect(ringLetters(bo)[0]?.style.opacity).toBe('0');
  });

  it('can drop the ring, or keep resting letters sharp', () => {
    const { container, rerender } = render(<MaskedAvatars avatars={people} ringed={false} />);
    expect(container.querySelectorAll('.name')).toHaveLength(0);
    rerender(<MaskedAvatars avatars={people} blurOnRest={false} />);
    expect(container.querySelector<HTMLElement>('.name span')?.style.filter).toBe('blur(0px)');
  });

  it('falls back to five sample avatars', () => {
    render(<MaskedAvatars />);
    expect(screen.getAllByRole('listitem')).toHaveLength(5);
  });
});
