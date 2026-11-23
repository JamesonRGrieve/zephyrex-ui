// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TypewriterEffect, TypewriterEffectSmooth } from './typewriter-effect';


describe('Aceternity/TypewriterEffect (vendored, unmodified)', () => {
  const WORDS = [{ text: 'Build' }, { text: 'apps', className: 'w-x' }];

  it('renders every word, keeping per-word classes', () => {
    const { container } = render(<TypewriterEffect words={WORDS} />);
    expect(container.textContent?.replace(/\s+/g, '')).toContain('Buildapps');
    expect(container.querySelectorAll('.w-x').length).toBeGreaterThan(0);
  });

  it('renders the smooth variant too', () => {
    const { container } = render(<TypewriterEffectSmooth words={WORDS} />);
    expect(container.textContent?.replace(/\s+/g, '')).toContain('Buildapps');
  });
});
