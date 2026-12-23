// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI SocialFlipButton (MIT), unmodified. Hover the
// group: the letters flip to their icons. The default icons are Font Awesome brand icons
// (CC BY 4.0) through react-icons.
import type { Meta, StoryObj } from '@storybook/react';
import { GitBranch, Mail, Rss } from 'lucide-react';
import SocialFlipButton from './social-flip-button';

const meta: Meta<typeof SocialFlipButton> = {
  title: 'Vengeance UI/SocialFlipButton',
  component: SocialFlipButton,
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<typeof SocialFlipButton>;

export const Contact: Story = {};

export const Custom: Story = {
  args: {
    items: [
      { letter: 'Z', icon: <GitBranch className='size-4' />, label: 'Source', href: '#' },
      { letter: 'U', icon: <Mail className='size-4' />, label: 'Email', href: '#' },
      { letter: 'I', icon: <Rss className='size-4' />, label: 'Feed', href: '#' },
    ],
    frontClassName: 'bg-primary text-primary-foreground',
  },
};
