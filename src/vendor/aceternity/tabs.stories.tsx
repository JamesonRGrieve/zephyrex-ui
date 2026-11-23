// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Tabs (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Tabs } from './tabs';


const meta: Meta<typeof Tabs> = { title: 'Aceternity/Tabs', component: Tabs, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof Tabs>;

export const Default: Story = {
  render: () => <div className='h-80 w-full max-w-3xl'><Tabs tabs={['Product', 'Services', 'Playground'].map((t) => ({ title: t, value: t.toLowerCase(), content: <div className='rounded-2xl bg-primary p-10 text-primary-foreground'>{t} tab</div> }))} /></div>,
};
