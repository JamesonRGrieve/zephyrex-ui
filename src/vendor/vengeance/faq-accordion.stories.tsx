// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI FaqAccordion (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { FaqAccordion } from './faq-accordion';

const meta: Meta<typeof FaqAccordion> = {
  title: 'Vengeance UI/FaqAccordion',
  component: FaqAccordion,
  tags: ['autodocs'],
  argTypes: { title: { control: 'text' } },
};
export default meta;

type Story = StoryObj<typeof FaqAccordion>;

export const Default: Story = {};

export const Custom: Story = {
  args: {
    title: 'Billing',
    items: [
      { question: 'When am I charged?', answer: 'On the first of each month.' },
      { question: 'Can I cancel?', answer: 'Any time, from your account page.' },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole('button', { name: /When am I charged/ });
    await userEvent.click(first);
    await expect(first).toHaveAttribute('aria-expanded', 'true');
  },
};
