// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TextEffect } from './text-effect';

describe('Motion Primitives/TextEffect (vendored, unmodified)', () => {
  it('exposes the full text via an sr-only span in per-word mode', () => {
    const { container } = render(<TextEffect>Hello world</TextEffect>);
    expect(container.querySelector('.sr-only')).toHaveTextContent('Hello world');
  });

  it('renders nothing while trigger is false', () => {
    const { container } = render(<TextEffect trigger={false}>Hidden</TextEffect>);
    expect(container).toBeEmptyDOMElement();
  });

  it('splits into per-character segments when per=char', () => {
    const { container } = render(
      <TextEffect per='char'>Hi</TextEffect>,
    );
    expect(container.querySelectorAll('span[aria-hidden="true"]').length).toBeGreaterThanOrEqual(2);
  });

  it('renders a custom root element via `as`', () => {
    const { container } = render(<TextEffect as='h2'>Title text</TextEffect>);
    expect(container.querySelector('h2')).toBeTruthy();
  });
});
