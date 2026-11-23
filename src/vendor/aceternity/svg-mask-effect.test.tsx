// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';
import { MaskContainer } from './svg-mask-effect';

describe('Aceternity/SvgMaskEffect (vendored, unmodified)', () => {
  it('renders both the masked content and the reveal text', () => {
    render(<MaskContainer revealText='beneath'>on top</MaskContainer>);
    expect(screen.getByText('on top')).toBeInTheDocument();
    expect(screen.getByText('beneath')).toBeInTheDocument();
  });

  it('follows the pointer without throwing', () => {
    const { container } = render(<MaskContainer revealText='r'>x</MaskContainer>);
    const root = container.firstElementChild as HTMLElement;
    expect(() => fireEvent.mouseMove(root, { clientX: 10, clientY: 10 })).not.toThrow();
  });
});
