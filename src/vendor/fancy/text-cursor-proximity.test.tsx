// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { useRef } from 'react';
import { describe, expect, it } from 'vitest';
import TextCursorProximity from './text-cursor-proximity';

const Harness = ({ text, className }: { text: string; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} data-testid='container'>
      <TextCursorProximity containerRef={ref} className={className} styles={{ transform: { from: 'scale(1)', to: 'scale(1.4)' }, color: { from: '#000000', to: '#7c3aed' } }}>
        {text}
      </TextCursorProximity>
    </div>
  );
};

describe('Fancy/TextCursorProximity (vendored, unmodified)', () => {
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
