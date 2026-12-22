// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { useRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import useClickOutside from './useClickOutside';

const Box = ({ onOutside }: { onOutside: (event: MouseEvent | TouchEvent) => void }) => {
  // The hook takes a non-null RefObject<HTMLElement>; React swaps in the real node on mount.
  const ref = useRef<HTMLDivElement>(document.createElement('div'));
  useClickOutside(ref, onOutside);
  return (
    <div>
      <div ref={ref}>inside</div>
      <button type='button'>outside</button>
    </div>
  );
};

describe('Motion Primitives/useClickOutside (vendored, unmodified)', () => {
  it('calls the handler for a mousedown outside the element', () => {
    const onOutside = vi.fn();
    render(<Box onOutside={onOutside} />);
    fireEvent.mouseDown(screen.getByText('outside'));
    expect(onOutside).toHaveBeenCalledOnce();
  });

  it('calls the handler for a touchstart outside the element', () => {
    const onOutside = vi.fn();
    render(<Box onOutside={onOutside} />);
    fireEvent.touchStart(screen.getByText('outside'));
    expect(onOutside).toHaveBeenCalledOnce();
  });

  it('ignores presses inside the element', () => {
    const onOutside = vi.fn();
    render(<Box onOutside={onOutside} />);
    fireEvent.mouseDown(screen.getByText('inside'));
    expect(onOutside).not.toHaveBeenCalled();
  });

  it('stops listening on unmount', () => {
    const onOutside = vi.fn();
    const { unmount } = render(<Box onOutside={onOutside} />);
    unmount();
    fireEvent.mouseDown(document.body);
    expect(onOutside).not.toHaveBeenCalled();
  });
});
