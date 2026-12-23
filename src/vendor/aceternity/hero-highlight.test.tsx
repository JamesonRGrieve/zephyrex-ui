// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HeroHighlight, Highlight as TextHighlight } from './hero-highlight';

describe('Aceternity/HeroHighlight (vendored, unmodified)', () => {
  it('renders highlighted text inside the dotted hero', () => {
    render(
      <HeroHighlight containerClassName='hh-x'>
        <p>
          plain <TextHighlight className='mark-x'>marked</TextHighlight>
        </p>
      </HeroHighlight>,
    );
    expect(screen.getByText('marked')).toHaveClass('mark-x');
    expect(document.querySelector('.hh-x')).not.toBeNull();
  });
});
