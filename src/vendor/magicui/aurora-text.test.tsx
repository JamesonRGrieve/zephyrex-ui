// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AuroraText } from './aurora-text';

describe('Magic UI/AuroraText (vendored, unmodified)', () => {
  it('renders the text twice: a screen-reader copy and an aria-hidden gradient copy', () => {
    render(<AuroraText>Aurora</AuroraText>);
    const copies = screen.getAllByText('Aurora');
    expect(copies).toHaveLength(2);
    expect(copies.some((el) => el.classList.contains('sr-only'))).toBe(true);
  });

  it('marks the gradient copy aria-hidden and applies the aurora animation', () => {
    const { container } = render(<AuroraText>x</AuroraText>);
    const gradient = container.querySelector('span[aria-hidden="true"]');
    expect(gradient).not.toBeNull();
    expect(gradient).toHaveClass('animate-aurora');
  });

  it('derives the animation duration from the speed prop', () => {
    const { container } = render(<AuroraText speed={2}>x</AuroraText>);
    const gradient = container.querySelector('span[aria-hidden="true"]') as HTMLElement;
    expect(gradient.style.animationDuration).toBe('5s');
  });

  it('builds a linear-gradient background from the supplied colors', () => {
    const { container } = render(<AuroraText colors={['#111111', '#222222']}>x</AuroraText>);
    const gradient = container.querySelector('span[aria-hidden="true"]') as HTMLElement;
    expect(gradient.style.backgroundImage).toContain('#111111');
    expect(gradient.style.backgroundImage).toContain('#222222');
  });

  it('merges a custom className onto the wrapper', () => {
    const { container } = render(<AuroraText className='text-6xl'>x</AuroraText>);
    expect(container.firstElementChild).toHaveClass('text-6xl');
  });
});
