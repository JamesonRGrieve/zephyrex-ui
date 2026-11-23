// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Tooltip } from './tooltip-card';

describe('Aceternity/TooltipCard (vendored, unmodified)', () => {
  it('shows its content on hover', () => {
    render(
      <Tooltip content='explained'>
        <span>term</span>
      </Tooltip>,
    );
    expect(screen.queryByText('explained')).toBeNull();
    fireEvent.mouseEnter(screen.getByText('term'));
    expect(screen.getByText('explained')).toBeInTheDocument();
  });
});
