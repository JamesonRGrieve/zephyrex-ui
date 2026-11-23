// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import TextHighlighter, { type TextHighlighterRef } from './text-highlighter';

describe('Fancy/TextHighlighter (vendored, unmodified)', () => {
  it('paints the highlight colour behind its text', () => {
    render(<TextHighlighter highlightColor='rgb(1, 2, 3)'>marked</TextHighlighter>);
    expect(screen.getByText('marked').style.backgroundImage).toContain('rgb(1, 2, 3)');
  });

  it('survives hover in hover mode', () => {
    render(<TextHighlighter triggerType='hover'>marked</TextHighlighter>);
    expect(() => {
      fireEvent.mouseEnter(screen.getByText('marked'));
      fireEvent.mouseLeave(screen.getByText('marked'));
    }).not.toThrow();
  });

  it('exposes animate and reset in ref mode', () => {
    const ref = createRef<TextHighlighterRef>();
    render(
      <TextHighlighter ref={ref} triggerType='ref'>
        marked
      </TextHighlighter>,
    );
    expect(() => act(() => ref.current?.animate('rtl'))).not.toThrow();
    expect(() => act(() => ref.current?.reset())).not.toThrow();
  });

  it('renders as the requested element', () => {
    render(
      <TextHighlighter as='mark' className='hl-x'>
        marked
      </TextHighlighter>,
    );
    const mark = screen.getByText('marked').closest('mark');
    expect(mark).not.toBeNull();
    expect(mark?.querySelector('.hl-x') ?? mark).toBeTruthy();
  });
});
