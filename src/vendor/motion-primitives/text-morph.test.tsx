// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TextMorph } from './text-morph';

describe('Motion Primitives/TextMorph (vendored, unmodified)', () => {
  it('labels the root element with the full text', () => {
    const { container } = render(<TextMorph>hi</TextMorph>);
    expect(container.querySelector('[aria-label="hi"]')).toBeTruthy();
  });

  it('renders one aria-hidden span per character', () => {
    const { container } = render(<TextMorph>hi</TextMorph>);
    expect(container.querySelectorAll('span[aria-hidden="true"]')).toHaveLength(2);
  });

  it('renders a paragraph root by default', () => {
    const { container } = render(<TextMorph>text</TextMorph>);
    expect(container.querySelector('p[aria-label="text"]')).toBeTruthy();
  });

  it('honors the `as` element type', () => {
    const { container } = render(<TextMorph as='h3'>Yo</TextMorph>);
    expect(container.querySelector('h3')).toBeTruthy();
  });
});
