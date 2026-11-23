// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI CardHoverEffect (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { HoverEffect } from './card-hover-effect';


const meta: Meta<typeof HoverEffect> = { title: 'Aceternity/CardHoverEffect', component: HoverEffect, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof HoverEffect>;

export const Default: Story = {
  render: () => <HoverEffect items={[{ title: 'Stripe', description: 'Payments infrastructure.', link: '#' }, { title: 'Netflix', description: 'Streaming.', link: '#' }, { title: 'Google', description: 'Search.', link: '#' }]} />,
};
