// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { GenerateButton } from './generate-button';

const word = (button: HTMLElement, cls: string) =>
  [...button.querySelectorAll(`.${cls} .gen-btn-letter`)].map((s) => s.textContent).join('');

describe('Vengeance UI/GenerateButton (vendored, unmodified)', () => {
  it('spells both labels letter by letter and starts idle', () => {
    render(<GenerateButton />);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('type', 'button');
    expect(word(button, 'gen-txt-1')).toBe('Generate');
    expect(word(button, 'gen-txt-2')).toBe('Generating');
    expect(button).toHaveAttribute('data-generating', 'false');
    expect(button.querySelector('svg.gen-btn-svg')).not.toBeNull();
  });

  it('enters the generating state on focus or click, and leaves it on blur', () => {
    const onClick = vi.fn();
    render(<GenerateButton onClick={onClick} className='extra' />);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('gen-btn', 'extra');
    fireEvent.focus(button);
    expect(button).toHaveAttribute('data-generating', 'true');
    fireEvent.blur(button);
    expect(button).toHaveAttribute('data-generating', 'false');
    fireEvent.click(button);
    expect(button).toHaveAttribute('data-generating', 'true');
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('lets isGenerating override focus in both directions', () => {
    const { rerender } = render(<GenerateButton isGenerating />);
    const button = screen.getByRole('button');
    fireEvent.blur(button);
    expect(button).toHaveAttribute('data-generating', 'true');
    rerender(<GenerateButton isGenerating={false} />);
    fireEvent.focus(button);
    expect(button).toHaveAttribute('data-generating', 'false');
  });

  it('writes the highlight hue into its stylesheet', () => {
    const { container, rerender } = render(<GenerateButton />);
    expect(container.querySelector('style')?.textContent).toContain('--highlight-color-hue: 210deg');
    rerender(<GenerateButton hue={120} />);
    expect(container.querySelector('style')?.textContent).toContain('--highlight-color-hue: 120deg');
  });
});
