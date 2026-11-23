// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BlurFade } from './blur-fade';

describe('Magic UI/BlurFade (vendored, unmodified)', () => {
  it('renders its children', () => {
    render(
      <BlurFade>
        <p>fade content</p>
      </BlurFade>,
    );
    expect(screen.getByText('fade content')).toBeInTheDocument();
  });

  it('applies the className to the animated wrapper', () => {
    const { container } = render(
      <BlurFade className='fade-x'>
        <p>x</p>
      </BlurFade>,
    );
    expect(container.querySelector('.fade-x')).not.toBeNull();
  });

  it('forwards arbitrary props to the motion element', () => {
    render(
      <BlurFade data-testid='bf'>
        <p>x</p>
      </BlurFade>,
    );
    expect(screen.getByTestId('bf')).toBeInTheDocument();
  });

  it('renders regardless of direction', () => {
    for (const direction of ['up', 'down', 'left', 'right'] as const) {
      const { container } = render(
        <BlurFade direction={direction}>
          <p>{`dir-${direction}`}</p>
        </BlurFade>,
      );
      expect(container.textContent).toContain(`dir-${direction}`);
    }
  });
});
