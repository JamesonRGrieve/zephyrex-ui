// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI Dock / DockIcon (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { HomeIcon, MailIcon, SettingsIcon, UserIcon } from 'lucide-react';
import { Dock, DockIcon } from './dock';

const meta: Meta<typeof Dock> = {
  title: 'Magic UI/Dock',
  component: Dock,
  tags: ['autodocs'],
  argTypes: {
    iconSize: { control: { type: 'range', min: 24, max: 96, step: 2 } },
    iconMagnification: { control: { type: 'range', min: 40, max: 120, step: 2 } },
    iconDistance: { control: { type: 'range', min: 60, max: 240, step: 10 } },
    disableMagnification: { control: 'boolean' },
    direction: { control: 'radio', options: ['top', 'middle', 'bottom'] },
  },
  args: {
    iconSize: 40,
    iconMagnification: 60,
    iconDistance: 140,
    disableMagnification: false,
    direction: 'middle',
  },
};
export default meta;

type Story = StoryObj<typeof Dock>;

const icons = [HomeIcon, UserIcon, MailIcon, SettingsIcon];

export const Default: Story = {
  render: (args) => (
    <Dock {...args}>
      {icons.map((Icon, i) => (
        <DockIcon key={i}>
          <Icon className='size-full text-foreground' />
        </DockIcon>
      ))}
    </Dock>
  ),
};

export const NoMagnification: Story = {
  args: { disableMagnification: true },
  render: Default.render,
};
