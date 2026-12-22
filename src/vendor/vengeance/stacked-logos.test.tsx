// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StackedLogos } from './stacked-logos';

const group = (...names: string[]) => names.map((n) => <span key={n}>{n}</span>);
const edges = (cell?: HTMLElement) => [...(cell?.children ?? [])].filter((c) => c.classList.contains('w-px')).length;
const groups = [group('A1', 'A2', 'A3'), group('B1', 'B2', 'B3')];

describe('Vengeance UI/StackedLogos (vendored, unmodified)', () => {
  it('renders one cell per group with its logos stacked and indexed', () => {
    const { container } = render(<StackedLogos logoGroups={groups} className='extra' />);
    const cells = [...container.querySelectorAll<HTMLElement>('.stacked-logos__cell')];
    expect(cells).toHaveLength(2);
    expect(cells.map((c) => c.style.getPropertyValue('--index'))).toEqual(['0', '1']);
    const items = [...(cells[1]?.querySelectorAll<HTMLElement>('[data-logo]') ?? [])];
    expect(items.map((i) => i.textContent)).toEqual(['B1', 'B2', 'B3']);
    expect(items.map((i) => i.style.getPropertyValue('--i'))).toEqual(['0', '1', '2']);
    expect(screen.getByText('A2')).toBeInTheDocument();
    // only the first cell draws the left edge line
    expect(edges(cells[0])).toBe(2);
    expect(edges(cells[1])).toBe(1);
  });

  it('exposes the layout and timing as CSS variables on the root', () => {
    const { container } = render(<StackedLogos logoGroups={groups} duration={12} stagger={0.5} logoWidth='150px' />);
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass('stacked-logos');
    expect(root.style.getPropertyValue('--duration')).toBe('12');
    expect(root.style.getPropertyValue('--items')).toBe('3');
    expect(root.style.getPropertyValue('--lists')).toBe('2');
    expect(root.style.getPropertyValue('--stagger')).toBe('0.5');
    expect(root.style.getPropertyValue('--logo-width')).toBe('150px');
    const grid = root.firstElementChild as HTMLElement;
    expect(grid.style.gridTemplateColumns).toBe('repeat(2, 150px)');
  });

  it('tracks the pointer relative to the grid for the glow', () => {
    const { container } = render(<StackedLogos logoGroups={groups} />);
    const root = container.firstElementChild as HTMLElement;
    const grid = root.firstElementChild as HTMLElement;
    grid.getBoundingClientRect = () => ({ left: 10, top: 20, right: 0, bottom: 0, width: 0, height: 0, x: 10, y: 20, toJSON: () => ({}) });
    fireEvent.mouseMove(root, { clientX: 110, clientY: 70 });
    expect(root.style.getPropertyValue('--mouse-x')).toBe('100px');
    expect(root.style.getPropertyValue('--mouse-y')).toBe('50px');
  });

  it('copes with no groups', () => {
    const { container } = render(<StackedLogos logoGroups={[]} />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.style.getPropertyValue('--items')).toBe('0');
    expect(container.querySelector('.stacked-logos__cell')).toBeNull();
  });
});
