// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AnimatedTooltip } from './animated-tooltip';
import { SAMPLE_PEOPLE } from './samples.fixture';

describe('Aceternity/AnimatedTooltip (vendored, unmodified)', () => {
  it('renders an avatar per person and names them on hover', () => {
    render(<AnimatedTooltip items={SAMPLE_PEOPLE} />);
    const avatars = screen.getAllByRole('img');
    expect(avatars).toHaveLength(3);
    fireEvent.mouseEnter(avatars[0]?.parentElement as HTMLElement);
    expect(screen.getByText('Jordan Lee')).toBeInTheDocument();
  });
});
