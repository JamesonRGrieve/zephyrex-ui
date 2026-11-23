// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { useRef } from 'react';
import { describe, expect, it } from 'vitest';
import VariableFontCursorProximity from './variable-font-cursor-proximity';

const Harness = ({ text, className }: { text: string; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} data-testid='container'>
      <VariableFontCursorProximity containerRef={ref} className={className} fromFontVariationSettings="'wght' 400" toFontVariationSettings="'wght' 900">
        {text}
      </VariableFontCursorProximity>
    </div>
  );
};

describe('Fancy/VariableFontCursorProximity (vendored, unmodified)', () => {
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
