// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { useRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { useOutsideClick } from './use-outside-click';

function Harness({ onOutside }: { onOutside: (event: Event) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useOutsideClick(ref, onOutside);
  return (
    <div>
      <div ref={ref}>
        <button type='button'>inside</button>
      </div>
      <button type='button'>outside</button>
    </div>
  );
}

describe('Vengeance UI/useOutsideClick (vendored, unmodified)', () => {
  it('calls back for a mousedown or touchstart outside the element only', () => {
    const onOutside = vi.fn();
    render(<Harness onOutside={onOutside} />);

    fireEvent.mouseDown(screen.getByRole('button', { name: 'inside' }));
    fireEvent.touchStart(screen.getByRole('button', { name: 'inside' }));
    expect(onOutside).not.toHaveBeenCalled();

    fireEvent.mouseDown(screen.getByRole('button', { name: 'outside' }));
    expect(onOutside).toHaveBeenCalledTimes(1);
    expect(onOutside.mock.calls[0]?.[0]).toBeInstanceOf(MouseEvent);
    fireEvent.touchStart(document.body);
    expect(onOutside).toHaveBeenCalledTimes(2);
  });

  it('stops listening on unmount', () => {
    const onOutside = vi.fn();
    const { unmount } = render(<Harness onOutside={onOutside} />);
    unmount();
    fireEvent.mouseDown(document.body);
    expect(onOutside).not.toHaveBeenCalled();
  });
});
