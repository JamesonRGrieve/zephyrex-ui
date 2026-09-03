// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TextLoop } from './text-loop';

describe('Motion Primitives/TextLoop (vendored, unmodified)', () => {
  it('renders the first item', () => {
    render(
      <TextLoop>
        <span>one</span>
        <span>two</span>
      </TextLoop>,
    );
    expect(screen.getByText('one')).toBeInTheDocument();
  });
});
