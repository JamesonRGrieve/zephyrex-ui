// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Marquee } from './marquee';

describe('Magic UI/Marquee (vendored, unmodified)', () => {
  it('repeats its children the default number of times (4)', () => {
    render(
      <Marquee>
        <span>tile</span>
      </Marquee>,
    );
    expect(screen.getAllByText('tile')).toHaveLength(4);
  });

  it('honors an explicit repeat count', () => {
    render(
      <Marquee repeat={2}>
        <span>tile</span>
      </Marquee>,
    );
    expect(screen.getAllByText('tile')).toHaveLength(2);
  });

  it('forwards arbitrary props to the root element', () => {
    render(
      <Marquee data-testid='mq' aria-label='logos'>
        <span>tile</span>
      </Marquee>,
    );
    const root = screen.getByTestId('mq');
    expect(root).toHaveAttribute('aria-label', 'logos');
    expect(root).toHaveClass('overflow-hidden');
  });

  it('switches to a column layout when vertical', () => {
    render(
      <Marquee data-testid='mq' vertical>
        <span>tile</span>
      </Marquee>,
    );
    expect(screen.getByTestId('mq')).toHaveClass('flex-col');
  });
});
