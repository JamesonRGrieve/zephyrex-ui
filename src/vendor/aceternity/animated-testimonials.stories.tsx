// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI AnimatedTestimonials (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { AnimatedTestimonials } from './animated-testimonials';
import { SAMPLE_PEOPLE } from './samples.fixture';

const meta: Meta<typeof AnimatedTestimonials> = { title: 'Aceternity/AnimatedTestimonials', component: AnimatedTestimonials, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof AnimatedTestimonials>;

export const Default: Story = {
  render: () => <AnimatedTestimonials testimonials={SAMPLE_PEOPLE.map((p) => ({ quote: `${p.name} on Zephyrex: it just works.`, name: p.name, designation: p.designation, src: p.image }))} />,
};
