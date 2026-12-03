// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { motionValue } from 'motion/react';
import { describe, expect, it } from 'vitest';
import { GoogleGeminiEffect } from './google-gemini-effect';

const lengths = () => [0.1, 0.2, 0.3, 0.4, 0.5].map((value) => motionValue(value));

describe('Aceternity/GoogleGeminiEffect (vendored, unmodified)', () => {
  it('shows the default copy and five animated paths', () => {
    const { container } = render(<GoogleGeminiEffect pathLengths={lengths()} />);
    expect(screen.getByText('Build with Aceternity UI')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'ui.aceternity.com' })).toBeInTheDocument();
    expect(container.querySelectorAll('svg path[stroke]').length).toBeGreaterThanOrEqual(5);
  });

  it('uses a custom title, description and class', () => {
    const { container } = render(<GoogleGeminiEffect pathLengths={lengths()} title='Hello' description='World' className='gg-x' />);
    expect(screen.getByText('Hello')).toBeInTheDocument();
    expect(screen.getByText('World')).toBeInTheDocument();
    expect(container.firstElementChild).toHaveClass('gg-x');
  });
});
