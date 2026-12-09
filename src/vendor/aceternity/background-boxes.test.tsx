// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';
import { Boxes } from './background-boxes';

describe('Aceternity/BackgroundBoxes (vendored, unmodified)', () => {
  // 15,000 motion boxes take longer than the default 5 s on a shared runner lane.
  it('renders the 150 x 100 grid of boxes', { timeout: 30_000 }, () => {
    const { container } = render(<Boxes className='bx-x' />);
    const root = container.querySelector('.bx-x') as HTMLElement;
    expect(root.children).toHaveLength(150);
    expect(root.firstElementChild?.children.length).toBeGreaterThanOrEqual(100);
  });
});
