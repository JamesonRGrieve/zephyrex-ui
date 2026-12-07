// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Code, CommentBubble, CommentBubbleDemo } from './illustration-comment-bubble';

describe('Cult UI/IllustrationCommentBubble (vendored, unmodified)', () => {
  it('shows the author, a deterministic avatar, device icons and content', () => {
    const { container } = render(
      <CommentBubble user='Ada' color='#123456' deviceIcons={['phone', 'chrome']} cursor={<span>cursor</span>}>
        Hello <Code>x</Code>
      </CommentBubble>,
    );
    const avatar = screen.getByAltText('Ada');
    expect(avatar.getAttribute('src')).toMatch(/^https:\/\/i\.pravatar\.cc\/48\?img=\d+$/);
    expect(screen.getByTitle('Ada')).toHaveAttribute('data-slot', 'collab-avatar');
    expect(screen.getByText('x')).toHaveAttribute('data-slot', 'collab-code');
    expect(container.querySelector('[data-slot="collab-comment-content"]')).toHaveTextContent('Hello x');
    expect(container.querySelectorAll('[data-slot="collab-comment-header"] svg')).toHaveLength(2);
    expect(screen.getByText('cursor')).toBeInTheDocument();
  });

  it('keeps the same avatar for the same name', () => {
    render(
      <>
        <CommentBubble user='Sam' color='#000'>a</CommentBubble>
        <CommentBubble user='Sam' color='#000'>b</CommentBubble>
      </>,
    );
    const [first, second] = screen.getAllByAltText('Sam');
    expect(first.getAttribute('src')).toBe(second.getAttribute('src'));
  });

  it('renders the demo comment', () => {
    const { container } = render(<CommentBubbleDemo />);
    expect(screen.getByText('Jane')).toBeInTheDocument();
    expect(screen.getByText('beta')).toBeInTheDocument();
    expect(container.querySelectorAll('[data-slot="collab-comment-header"] svg')).toHaveLength(3);
  });
});
