// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI AuroraHero (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { AuroraHero } from './aurora-hero';

const meta: Meta<typeof AuroraHero> = {
  title: 'Vengeance UI/AuroraHero',
  component: AuroraHero,
  tags: ['autodocs'],
  argTypes: { title: { control: 'text' } },
  args: { title: 'An awesome title' },
  parameters: { layout: 'fullscreen' },
};
export default meta;

type Story = StoryObj<typeof AuroraHero>;

export const Default: Story = {};

export const CustomTitle: Story = { args: { title: 'Northern lights' } };
