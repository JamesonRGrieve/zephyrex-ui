// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import Carousel from './carousel';
import { sampleImage } from './samples.fixture';

describe('Aceternity/Carousel (vendored, unmodified)', () => {
  it('renders each slide and moves between them', async () => {
    render(<Carousel slides={[0, 1, 2].map((i) => ({ title: `Slide ${i}`, button: 'Go', src: sampleImage(i) }))} />);
    expect(screen.getByText('Slide 0')).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: 'Go' })).toHaveLength(3);
    const next = screen.getByTitle(/next slide/i);
    await userEvent.click(next);
    expect(screen.getByText('Slide 1')).toBeInTheDocument();
  });
});
