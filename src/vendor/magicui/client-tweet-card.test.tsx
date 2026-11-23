// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { useTweet } from 'react-tweet';
import { describe, expect, it, vi } from 'vitest';
import { ClientTweetCard } from './client-tweet-card';
import { SAMPLE_TWEET } from './tweet.fixture';

vi.mock('react-tweet', async (importOriginal) => ({
  ...(await importOriginal<typeof import('react-tweet')>()),
  useTweet: vi.fn(),
}));

const mockUseTweet = vi.mocked(useTweet);

describe('Magic UI/ClientTweetCard (vendored, unmodified)', () => {
  it('shows the fallback while loading', () => {
    mockUseTweet.mockReturnValue({ data: undefined, error: undefined, isLoading: true });
    render(<ClientTweetCard id='1' fallback={<p>loading…</p>} />);
    expect(screen.getByText('loading…')).toBeInTheDocument();
  });

  it('renders the tweet once loaded', () => {
    mockUseTweet.mockReturnValue({ data: SAMPLE_TWEET, error: undefined, isLoading: false });
    render(<ClientTweetCard id='1' />);
    expect(screen.getByText('Zephyrex Studio')).toBeInTheDocument();
  });

  it('shows not-found on error and lets onError map the error', () => {
    const onError = vi.fn(() => 'mapped');
    mockUseTweet.mockReturnValue({ data: undefined, error: new Error('boom'), isLoading: false });
    render(<ClientTweetCard id='1' onError={onError} />);
    expect(screen.getByText('Tweet not found')).toBeInTheDocument();
    expect(onError).toHaveBeenCalled();
  });

  it('uses a custom TweetNotFound component', () => {
    mockUseTweet.mockReturnValue({ data: undefined, error: undefined, isLoading: false });
    render(<ClientTweetCard id='1' components={{ TweetNotFound: () => <p>custom missing</p> }} />);
    expect(screen.getByText('custom missing')).toBeInTheDocument();
  });
});
