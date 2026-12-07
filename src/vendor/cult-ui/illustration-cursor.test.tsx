// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { restoreStubs, stubAnimationFrame } from '../../../tests/vendor-stubs';
import { Cursor, CursorDemo, CursorSvg } from './illustration-cursor';

describe('Cult UI/IllustrationCursor (vendored, unmodified)', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    restoreStubs();
  });

  it('labels a visible cursor and floats it on animation frames', async () => {
    stubAnimationFrame();
    render(<Cursor name='Ada' color='rgb(1, 2, 3)' side='left' style={{ left: 10 }} />);
    const label = screen.getByText('Ada');
    expect(label).toHaveAttribute('data-slot', 'collab-cursor-label');
    expect(label.style.background).toBe('rgb(1, 2, 3)');
    const float = label.parentElement as HTMLElement;
    expect(float.style.opacity).toBe('1');
    await waitFor(() => expect(float.style.transform).toMatch(/^translate\(/));
    expect((float.parentElement as HTMLElement).style.left).toBe('10px');
  });

  it('fades a delayed cursor in after 800 ms', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    render(<Cursor name='Bo' color='#000' side='right' delay />);
    const float = screen.getByText('Bo').parentElement as HTMLElement;
    expect(float.style.opacity).toBe('0');
    expect(float.style.filter).toBe('blur(6px)');
    await act(async () => {
      await vi.advanceTimersByTimeAsync(800);
    });
    expect(float.style.opacity).toBe('1');
  });

  it('mirrors the arrow for a right-side label', () => {
    const { container, rerender } = render(<CursorSvg flip />);
    expect(container.querySelector('svg')?.style.transform).toBe('scaleX(-1)');
    rerender(<CursorSvg />);
    expect(container.querySelector('svg')?.getAttribute('style')).toBeNull();
  });

  it('places six seeded collaborators in the demo', () => {
    render(<CursorDemo />);
    expect(screen.getByRole('heading', { name: 'Live collaborators' })).toBeInTheDocument();
    expect(screen.getByText('6 online')).toBeInTheDocument();
    for (const name of ['John', 'Jane', 'Jim', 'Jill', 'Jack', 'Mina']) {
      expect(screen.getByText(name)).toBeInTheDocument();
    }
    const first = screen.getByText('John').closest('[data-slot="collab-cursor"]') as HTMLElement;
    expect(first.style.left).toMatch(/^calc\(50% \+ -?\d+px\)$/);
  });
});
