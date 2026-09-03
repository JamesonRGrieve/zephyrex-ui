// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TransitionPanel } from './transition-panel';

function Panels({ index }: { index: number }) {
  return (
    <TransitionPanel activeIndex={index} className='panel-root'>
      <div>Panel one</div>
      <div>Panel two</div>
      <div>Panel three</div>
    </TransitionPanel>
  );
}

describe('Motion Primitives/TransitionPanel (vendored, unmodified)', () => {
  it('renders only the active child', () => {
    render(<Panels index={0} />);
    expect(screen.getByText('Panel one')).toBeInTheDocument();
    expect(screen.queryByText('Panel two')).not.toBeInTheDocument();
    expect(screen.queryByText('Panel three')).not.toBeInTheDocument();
  });

  it('swaps to the child at the new active index', () => {
    const { rerender } = render(<Panels index={0} />);
    rerender(<Panels index={2} />);
    expect(screen.getByText('Panel three')).toBeInTheDocument();
  });

  it('applies the className to the relative wrapper', () => {
    const { container } = render(<Panels index={0} />);
    expect(container.firstChild).toHaveClass('relative', 'panel-root');
  });
});
