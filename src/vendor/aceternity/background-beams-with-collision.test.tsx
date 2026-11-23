// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';
import { BackgroundBeamsWithCollision } from './background-beams-with-collision';

describe('Aceternity/BackgroundBeamsWithCollision (vendored, unmodified)', () => {
  it('renders its children above the beams', () => {
    const { container } = render(
      <BackgroundBeamsWithCollision className='bbc-x'>
        <p>title</p>
      </BackgroundBeamsWithCollision>,
    );
    expect(screen.getByText('title')).toBeInTheDocument();
    expect(container.querySelector('.bbc-x')).not.toBeNull();
  });
});
