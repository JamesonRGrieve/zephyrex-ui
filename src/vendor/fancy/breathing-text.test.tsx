// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import BreathingText from './breathing-text';

const FROM = "'wght' 100";
const TO = "'wght' 800";

describe('Fancy/BreathingText (vendored, unmodified)', () => {
  it('renders one animated span per letter plus an sr-only copy', () => {
    const { container } = render(
      <BreathingText fromFontVariationSettings={FROM} toFontVariationSettings={TO}>
        Hi there
      </BreathingText>,
    );
    // aria-hidden animated letters, one per character
    expect(container.querySelectorAll('[aria-hidden="true"]')).toHaveLength('Hi there'.length);
    // accessible full-text copy
    expect(container.querySelector('.sr-only')).toHaveTextContent('Hi there');
  });

  it('renders as a custom tag', () => {
    const { container } = render(
      <BreathingText as='h2' fromFontVariationSettings={FROM} toFontVariationSettings={TO}>
        Big
      </BreathingText>,
    );
    expect(container.querySelector('h2')).not.toBeNull();
  });

  it('exposes the text via the data-text attribute', () => {
    const { container } = render(
      <BreathingText fromFontVariationSettings={FROM} toFontVariationSettings={TO}>
        Tag
      </BreathingText>,
    );
    expect(container.firstElementChild).toHaveAttribute('data-text', 'Tag');
  });
});
