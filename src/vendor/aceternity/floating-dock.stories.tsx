// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI FloatingDock (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { FloatingDock } from './floating-dock';


const meta: Meta<typeof FloatingDock> = { title: 'Aceternity/FloatingDock', component: FloatingDock, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof FloatingDock>;

export const Default: Story = {
  render: () => <FloatingDock items={['Home', 'Docs', 'GitHub'].map((t) => ({ title: t, icon: <span className='text-xs'>{t[0]}</span>, href: '#' }))} />,
};
