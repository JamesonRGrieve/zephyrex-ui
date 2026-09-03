// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives Dock (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Home, Search, Settings, User } from 'lucide-react';
import { Dock, DockIcon, DockItem, DockLabel } from './dock';

const meta: Meta<typeof Dock> = {
  title: 'Motion Primitives/Dock',
  component: Dock,
  tags: ['autodocs'],
  argTypes: {
    magnification: { control: { type: 'range', min: 40, max: 120, step: 10 } },
    distance: { control: { type: 'range', min: 50, max: 250, step: 10 } },
    panelHeight: { control: { type: 'range', min: 48, max: 96, step: 4 } },
    className: { control: 'text' },
    spring: { control: 'object' },
  },
  args: { magnification: 80, distance: 150, panelHeight: 64 },
};
export default meta;

type Story = StoryObj<typeof Dock>;

const apps = [
  { label: 'Home', icon: Home },
  { label: 'Search', icon: Search },
  { label: 'Profile', icon: User },
  { label: 'Settings', icon: Settings },
];

export const AppDock: Story = {
  render: (args) => (
    <div className='flex w-full items-end justify-center py-10'>
      <Dock {...args}>
        {apps.map((app) => (
          <DockItem key={app.label} className='rounded-full bg-muted'>
            <DockLabel>{app.label}</DockLabel>
            <DockIcon>
              <app.icon className='h-full w-full text-foreground' />
            </DockIcon>
          </DockItem>
        ))}
      </Dock>
    </div>
  ),
};

export const Compact: Story = {
  args: { magnification: 56, panelHeight: 56 },
  render: (args) => (
    <div className='flex w-full items-end justify-center py-10'>
      <Dock {...args}>
        {apps.slice(0, 3).map((app) => (
          <DockItem key={app.label} className='rounded-lg bg-card'>
            <DockLabel>{app.label}</DockLabel>
            <DockIcon>
              <app.icon className='h-full w-full text-primary' />
            </DockIcon>
          </DockItem>
        ))}
      </Dock>
    </div>
  ),
};
