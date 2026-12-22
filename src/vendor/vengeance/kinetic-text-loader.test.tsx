// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { KineticTextLoader } from './kinetic-text-loader';

const letters = (container: HTMLElement) => [...container.querySelectorAll<HTMLElement>('p > span')];

describe('Vengeance UI/KineticTextLoader (vendored, unmodified)', () => {
  it('spells "Loading" with a bouncing L and a dotless, stretching i', () => {
    const { container } = render(<KineticTextLoader />);
    expect(screen.getByLabelText('Loading')).toBeInTheDocument();
    const spans = letters(container);
    expect(spans.map((s) => s.textContent).join('')).toBe('Loadıng');
    expect(spans[0]?.getAttribute('style')).toContain('ktl-l-bounce');
    expect(spans[4]?.getAttribute('style')).toContain('ktl-letterStretch');
    expect(spans[1]?.hasAttribute('style')).toBe(false);
  });

  it('only animates letters that match the L and i positions', () => {
    const { container } = render(<KineticTextLoader text='Wait' />);
    const spans = letters(container);
    expect(spans.map((s) => s.textContent).join('')).toBe('Wait');
    expect(spans.some((s) => s.hasAttribute('style'))).toBe(false);
  });

  it('ships its keyframes and forwards div props', () => {
    const { container } = render(<KineticTextLoader role='status' className='extra' />);
    expect(screen.getByRole('status')).toHaveClass('extra');
    expect(container.querySelector('style')?.textContent).toContain('@keyframes ktl-dotMove');
  });
});
