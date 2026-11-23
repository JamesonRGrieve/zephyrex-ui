// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DragElements from './drag-elements';

describe('Fancy/DragElements (vendored, unmodified)', () => {
  it('wraps each child in a draggable element inside the constraint box', () => {
    const { container } = render(
      <DragElements className='drag-x'>
        <span>one</span>
        <span>two</span>
      </DragElements>,
    );
    expect(container.firstElementChild).toHaveClass('drag-x');
    expect(screen.getByText('one').parentElement?.parentElement).toBe(container.firstElementChild);
    expect(screen.getByText('two')).toBeInTheDocument();
  });
});
