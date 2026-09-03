// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Cursor } from './cursor';

describe('Motion Primitives/Cursor (vendored, unmodified)', () => {
  it('renders its child when not attached to a parent (visible by default)', () => {
    render(
      <Cursor>
        <span>cursor-dot</span>
      </Cursor>,
    );
    expect(screen.getByText('cursor-dot')).toBeInTheDocument();
  });

  it('mounts a fixed, pointer-events-none overlay with a merged className', () => {
    const { container } = render(
      <Cursor className='text-primary'>
        <span>dot</span>
      </Cursor>,
    );
    const root = container.querySelector('.fixed') as HTMLElement;
    expect(root).toBeTruthy();
    expect(root).toHaveClass('pointer-events-none', 'text-primary');
  });

  it('keeps the child hidden initially when attached to a parent', () => {
    render(
      <div>
        <Cursor attachToParent>
          <span>hidden-dot</span>
        </Cursor>
      </div>,
    );
    expect(screen.queryByText('hidden-dot')).not.toBeInTheDocument();
  });
});
