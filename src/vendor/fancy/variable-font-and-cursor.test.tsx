// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { useRef } from 'react';
import { describe, expect, it } from 'vitest';
import VariableFontAndCursor from './variable-font-and-cursor';

const Harness = ({ text, className }: { text: string; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} data-testid='container'>
      <VariableFontAndCursor containerRef={ref} className={className} fontVariationMapping={{ y: { name: 'wght', min: 100, max: 900 }, x: { name: 'slnt', min: 0, max: -10 } }}>
        {text}
      </VariableFontAndCursor>
    </div>
  );
};

describe('Fancy/VariableFontAndCursor (vendored, unmodified)', () => {
  it('renders its text', () => {
    render(<Harness text='near me' />);
    expect(screen.getAllByText((_, el) => el?.textContent === 'near me').length).toBeGreaterThan(0);
  });

  it('follows the pointer inside its container without throwing', () => {
    render(<Harness text='near me' />);
    expect(() => fireEvent.mouseMove(screen.getByTestId('container'), { clientX: 10, clientY: 10 })).not.toThrow();
  });

  it('merges a className', () => {
    const { container } = render(<Harness text='x' className='prox-x' />);
    expect(container.querySelector('.prox-x')).not.toBeNull();
  });
});
