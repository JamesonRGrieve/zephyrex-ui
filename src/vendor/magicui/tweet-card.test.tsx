// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { MagicTweet, TweetCard, TweetNotFound, TweetSkeleton, truncate } from './tweet-card';
import { SAMPLE_TWEET } from './tweet.fixture';

vi.mock('react-tweet/api', () => ({
  getTweet: vi.fn(async (id: string) =>
    id === 'missing' ? undefined : (await import('./tweet.fixture')).SAMPLE_TWEET,
  ),
}));

describe('Magic UI/TweetCard (vendored, unmodified)', () => {
  it('truncate shortens long strings with an ellipsis and leaves short ones', () => {
    expect(truncate('abcdefghij', 6)).toBe('abc...');
    expect(truncate('abc', 6)).toBe('abc');
    expect(truncate(null, 6)).toBeNull();
  });

  it('renders the author, handle and text of a tweet', () => {
    render(<MagicTweet tweet={SAMPLE_TWEET} />);
    expect(screen.getByText('Zephyrex Studio')).toBeInTheDocument();
    expect(screen.getByText('@zephyrex')).toBeInTheDocument();
    expect(screen.getByText(/Shipping an animated UI library/)).toBeInTheDocument();
  });

  it('tolerates a tweet without entities', () => {
    const { entities: _ignored, ...bare } = SAMPLE_TWEET;
    expect(() => render(<MagicTweet tweet={bare} />)).not.toThrow();
  });

  it('renders the skeleton and not-found states', () => {
    const { container } = render(<TweetSkeleton className='skel-x' />);
    expect(container.firstElementChild).toHaveClass('skel-x');
    render(<TweetNotFound />);
    expect(screen.getByRole('heading', { name: 'Tweet not found' })).toBeInTheDocument();
  });

  it('TweetCard resolves to the tweet, or to not-found', async () => {
    render(await TweetCard({ id: 'ok' }));
    expect(screen.getByText('Zephyrex Studio')).toBeInTheDocument();
    render(await TweetCard({ id: 'missing' }));
    expect(screen.getByText('Tweet not found')).toBeInTheDocument();
  });
});
