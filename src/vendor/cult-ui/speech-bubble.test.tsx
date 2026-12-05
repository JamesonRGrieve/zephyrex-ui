// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SpeechBubble, SpeechBubbleCursor, SpeechBubbleRoot } from './speech-bubble';

const slot = (container: HTMLElement, name: string) => container.querySelector(`[data-slot="${name}"]`);

describe('Cult UI/SpeechBubble (vendored, unmodified)', () => {
  it('composes root, body, tail, heading and cursor', () => {
    const { container } = render(<SpeechBubble className='m-4'>Hello there</SpeechBubble>);
    expect(screen.getByRole('heading', { name: 'Hello there' })).toHaveAttribute('data-slot', 'speech-bubble-text');
    // tailwind-merge lets the caller's margin replace the default mr-12.
    expect(slot(container, 'speech-bubble')).toHaveClass('m-4');
    expect(slot(container, 'speech-bubble')).not.toHaveClass('mr-12');
    expect(slot(container, 'speech-bubble-body')).not.toBeNull();
    expect(slot(container, 'speech-bubble-tail')).toHaveAttribute('aria-hidden', 'true');
    expect(slot(container, 'speech-bubble-cursor')).not.toBeNull();
  });

  it('hides the cursor when asked', () => {
    const { container } = render(<SpeechBubble showCursor={false}>Quiet</SpeechBubble>);
    expect(slot(container, 'speech-bubble-cursor')).toBeNull();
  });

  it('exposes the parts for custom composition', () => {
    const { container } = render(
      <SpeechBubbleRoot id='root'>
        <SpeechBubbleCursor className='bg-red-500' />
      </SpeechBubbleRoot>,
    );
    expect(container.querySelector('#root')).toHaveAttribute('data-slot', 'speech-bubble');
    expect(slot(container, 'speech-bubble-cursor')).toHaveClass('bg-red-500', 'animate-pulse');
  });
});
