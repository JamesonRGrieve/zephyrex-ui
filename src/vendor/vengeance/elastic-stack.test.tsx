// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ElasticStack, type ElasticStackItem } from './elastic-stack';

const items: ElasticStackItem[] = [{ id: 1, name: 'Ada' }, { id: 2, name: 'Bo' }, { id: 3 }, { id: 4, name: 'Di' }];

const bubbles = (container: HTMLElement) => [...(container.firstElementChild?.children ?? [])] as HTMLElement[];

describe('Vengeance UI/ElasticStack (vendored, unmodified)', () => {
  it('shows an image, a name initial or the position for each item, overlapping all but the first', () => {
    const { container } = render(
      <ElasticStack items={[{ id: 'p', image: '/p.png', name: 'Pat' }, ...items]} itemSize={40} overlap={12} />,
    );
    expect(screen.getByRole('img', { name: 'Pat' })).toHaveAttribute('src', '/p.png');
    const all = bubbles(container);
    expect(all.map((b) => b.textContent)).toEqual(['', 'A', 'B', '4', 'D']);
    expect(all[0]?.style.marginLeft).toBe('0px');
    expect(all[1]?.style.marginLeft).toBe('-12px');
    expect(all[1]?.style.width).toBe('40px');
  });

  it('lifts the hovered item and pushes its neighbours apart, then settles on leave', () => {
    const { container } = render(<ElasticStack items={items} />);
    const all = bubbles(container);
    fireEvent.mouseEnter(all[1] as HTMLElement);
    expect(all[1]?.style.transform).toBe('translateX(0px) scale(1.25)');
    expect(all[1]?.style.zIndex).toBe('100');
    expect(all[1]).toHaveClass('shadow-xl');
    // left neighbour: -min(pushForce * 0, overlap) = 0; right neighbours clear by overlap, then fall off
    expect(all[0]?.style.transform).toBe('translateX(0px) scale(1)');
    expect(all[2]?.style.transform).toBe('translateX(30px) scale(1)');
    expect(all[3]?.style.transform).toBe('translateX(15px) scale(1)');
    expect(all[3]?.style.zIndex).toBe('3');

    fireEvent.mouseLeave(container.firstElementChild as HTMLElement);
    expect(all.every((b) => b.style.transform === 'translateX(0px) scale(1)')).toBe(true);
    expect(all[1]).toHaveClass('shadow-sm');
  });

  it('pushes left neighbours left when a later item is hovered', () => {
    const { container } = render(<ElasticStack items={items} pushForce={10} overlap={30} />);
    const all = bubbles(container);
    fireEvent.mouseEnter(all[3] as HTMLElement);
    expect(all[1]?.style.transform).toBe('translateX(-10px) scale(1)');
    expect(all[2]?.style.transform).toBe('translateX(-20px) scale(1)');
  });
});
