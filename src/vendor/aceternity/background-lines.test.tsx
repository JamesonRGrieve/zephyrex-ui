// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';
import { BackgroundLines } from './background-lines';

describe('Aceternity/BackgroundLines (vendored, unmodified)', () => {
  it('renders its children over animated svg lines', () => {
    const { container } = render(
      <BackgroundLines className='bl-x'>
        <p>over</p>
      </BackgroundLines>,
    );
    expect(screen.getByText('over')).toBeInTheDocument();
    expect(container.querySelectorAll('path').length).toBeGreaterThan(0);
    expect(container.querySelector('.bl-x')).not.toBeNull();
  });
});
