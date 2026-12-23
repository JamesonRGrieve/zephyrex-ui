// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI OrganicButton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { OrganicButton } from './organic-button';

const meta: Meta<typeof OrganicButton> = {
  title: 'Cult UI/OrganicButton',
  component: OrganicButton,
  tags: ['autodocs'],
  argTypes: {
    variantColor: { control: 'select', options: ['primary', 'secondary', 'dither', 'toggleOff'] },
    size: { control: 'radio', options: ['sm', 'md', 'lg'] },
    animationSpeed: { control: 'radio', options: ['slow', 'normal', 'fast'] },
  },
  args: { label: 'Get started', href: '#start' },
};
export default meta;
type Story = StoryObj<typeof OrganicButton>;

export const Primary: Story = {};
export const Secondary: Story = { args: { variantColor: 'secondary' } };
export const DitherLarge: Story = { args: { variantColor: 'dither', size: 'lg' } };
export const ToggleOffSmall: Story = { args: { variantColor: 'toggleOff', size: 'sm', animationSpeed: 'fast' } };
export const ExternalLink: Story = { args: { href: 'https://example.com', label: 'Visit site' } };
