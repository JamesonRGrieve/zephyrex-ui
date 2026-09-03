// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TextGenerateEffect } from './text-generate-effect';

describe('Aceternity UI/TextGenerateEffect (vendored, unmodified)', () => {
  it('renders one span per word', () => {
    const { container } = render(<TextGenerateEffect words='alpha beta gamma' />);
    expect(container.querySelectorAll('span')).toHaveLength(3);
  });

  it('renders the full text content', () => {
    const { container } = render(<TextGenerateEffect words='hello world' />);
    expect(container).toHaveTextContent('hello world');
  });

  it('applies a custom className to the wrapper', () => {
    const { container } = render(<TextGenerateEffect words='x' className='max-w-md' />);
    expect(container.querySelector('.font-bold')).toHaveClass('max-w-md');
  });
});
