// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { CoolMode } from './cool-mode';

describe('Magic UI/CoolMode (vendored, unmodified)', () => {
  afterEach(() => {
    document.getElementById('_coolMode_effect')?.remove();
  });

  it('renders its child inside a span wrapper', () => {
    const { container } = render(
      <CoolMode>
        <button type='button'>press</button>
      </CoolMode>,
    );
    expect(container.firstElementChild?.tagName).toBe('SPAN');
    expect(screen.getByRole('button', { name: 'press' })).toBeInTheDocument();
  });

  it('mounts a fixed, fullscreen particle container on the document body', () => {
    render(
      <CoolMode>
        <button type='button'>press</button>
      </CoolMode>,
    );
    const layer = document.getElementById('_coolMode_effect');
    expect(layer).not.toBeNull();
    expect(layer?.getAttribute('style')).toContain('pointer-events:none');
  });

  it('handles pointer interaction on the trigger without throwing', () => {
    render(
      <CoolMode>
        <button type='button'>press</button>
      </CoolMode>,
    );
    const button = screen.getByRole('button');
    expect(() => {
      fireEvent.mouseMove(button, { clientX: 10, clientY: 10 });
      fireEvent.mouseDown(button);
      fireEvent.mouseUp(button);
    }).not.toThrow();
  });
});
