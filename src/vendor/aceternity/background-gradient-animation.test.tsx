// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';
import { BackgroundGradientAnimation } from './background-gradient-animation';

describe('Aceternity/BackgroundGradientAnimation (vendored, unmodified)', () => {
  it('renders its children and publishes the gradient colours', () => {
    const { container } = render(
      <BackgroundGradientAnimation firstColor='1, 2, 3' gradientBackgroundStart='rgb(0, 0, 0)'>
        <p>content</p>
      </BackgroundGradientAnimation>,
    );
    expect(screen.getByText('content')).toBeInTheDocument();
    const root = container.firstElementChild as HTMLElement;
    expect(document.body.style.getPropertyValue('--first-color') || root.outerHTML).toContain('1, 2, 3');
  });
});
