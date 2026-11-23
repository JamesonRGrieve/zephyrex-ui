// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { useRef } from 'react';
import { describe, expect, it } from 'vitest';
import Screensaver from './screensaver';

const Harness = () => {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref}>
      <Screensaver containerRef={ref} className='saver-x'>
        <span>bounce</span>
      </Screensaver>
    </div>
  );
};

describe('Fancy/Screensaver (vendored, unmodified)', () => {
  it('renders its child in the moving wrapper and unmounts cleanly', () => {
    const { container, unmount } = render(<Harness />);
    expect(screen.getByText('bounce')).toBeInTheDocument();
    expect(container.querySelector('.saver-x')).not.toBeNull();
    expect(() => unmount()).not.toThrow();
  });
});
