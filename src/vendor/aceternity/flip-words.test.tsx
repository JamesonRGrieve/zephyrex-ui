// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FlipWords } from './flip-words';


describe('Aceternity/FlipWords (vendored, unmodified)', () => {
  it('shows the first word, one letter span at a time', () => {
    const { container } = render(<FlipWords words={['better', 'modern']} />);
    expect(container.textContent).toContain('better');
  });
});
