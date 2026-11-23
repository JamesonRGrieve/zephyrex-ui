// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import CSSBox, { type CSSBoxRef } from './css-box';

describe('Fancy/CSSBox (vendored, unmodified)', () => {
  it('renders the faces it is given', () => {
    render(<CSSBox width={50} height={50} depth={50} faces={{ front: <span>F</span>, back: <span>B</span> }} />);
    expect(screen.getByText('F')).toBeInTheDocument();
    expect(screen.getByText('B')).toBeInTheDocument();
  });

  it('rotates through its ref', () => {
    const ref = createRef<CSSBoxRef>();
    render(<CSSBox ref={ref} width={50} height={50} depth={50} />);
    act(() => ref.current?.rotateTo(30, 60));
    expect(ref.current?.getCurrentRotation()).toEqual({ x: 30, y: 60 });
    act(() => ref.current?.showFront());
    expect(ref.current?.getCurrentRotation()).toEqual({ x: 0, y: 0 });
  });
});
