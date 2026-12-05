// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TweetGrid } from './tweet-grid';

describe('Cult UI/TweetGrid (vendored, unmodified)', () => {
  it('renders one placeholder card per tweet id, duplicates included', () => {
    render(<TweetGrid tweets={['a', 'b', 'a']} />);
    expect(screen.getAllByText(/This is a mock tweet placeholder/)).toHaveLength(3);
    expect(screen.getAllByText(/Tweet ID: a/)).toHaveLength(2);
  });

  it('uses three columns and medium spacing by default', () => {
    const { container } = render(<TweetGrid tweets={['x']} className='mx-auto' />);
    const grid = container.firstElementChild as HTMLElement;
    expect(grid).toHaveClass('md:columns-3', 'mx-auto');
    expect(grid.firstElementChild).toHaveClass('break-inside-avoid', 'mb-4');
  });

  it('applies the column and spacing variants', () => {
    const { container } = render(<TweetGrid tweets={['x']} columns={5} spacing='lg' />);
    const grid = container.firstElementChild as HTMLElement;
    expect(grid).toHaveClass('xl:columns-5');
    expect(grid.firstElementChild).toHaveClass('mb-6');
  });
});
