// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Timeline } from './timeline';


describe('Aceternity/Timeline (vendored, unmodified)', () => {
  it('renders each entry with its title and content', () => {
    render(<Timeline data={[{ title: '2024', content: <p>launch</p> }, { title: '2025', content: <p>growth</p> }]} />);
    expect(screen.getAllByText('2024').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('launch')).toBeInTheDocument();
    expect(screen.getByText('growth')).toBeInTheDocument();
  });
});
