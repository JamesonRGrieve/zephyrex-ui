// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SimpleMarquee from './simple-carousel';

describe('Fancy/SimpleCarousel (vendored, unmodified)', () => {
  it('repeats its children and hides the copies from assistive technology', () => {
    const { container } = render(
      <SimpleMarquee repeat={3} className='mq-x'>
        <span>word</span>
      </SimpleMarquee>,
    );
    expect(screen.getAllByText('word')).toHaveLength(3);
    expect(container.querySelectorAll('[aria-hidden="true"]')).toHaveLength(2);
    expect(container.querySelector('.mq-x')).not.toBeNull();
  });

  it('lays out vertically for up/down', () => {
    const { container } = render(
      <SimpleMarquee direction='up'>
        <span>word</span>
      </SimpleMarquee>,
    );
    expect(container.querySelector('.flex-col')).not.toBeNull();
  });
});
