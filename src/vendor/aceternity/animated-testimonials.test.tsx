// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { AnimatedTestimonials } from './animated-testimonials';
import { SAMPLE_PEOPLE } from './samples.fixture';

describe('Aceternity/AnimatedTestimonials (vendored, unmodified)', () => {
  const TESTIMONIALS = SAMPLE_PEOPLE.map((p) => ({ quote: `quote from ${p.name}`, name: p.name, designation: p.designation, src: p.image }));

  it('shows the first testimonial and moves to the next', async () => {
    render(<AnimatedTestimonials testimonials={TESTIMONIALS} />);
    expect(screen.getByRole('heading', { name: 'Jordan Lee' })).toBeInTheDocument();
    const buttons = screen.getAllByRole('button');
    await userEvent.click(buttons[buttons.length - 1] as HTMLElement);
    expect(await screen.findByRole('heading', { name: 'Sam Rivera' })).toBeInTheDocument();
  });
});
