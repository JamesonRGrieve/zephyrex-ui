// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Moving Line (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import MovingLine, { Content } from './moving-line';

const meta: Meta<typeof MovingLine> = { title: 'Aceternity/MovingLine', component: MovingLine, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof MovingLine>;

export const Default: Story = { render: () => <div className='bg-slate-900 p-10'><MovingLine /></div> };
export const ContentBlock: Story = { render: () => <div className='bg-slate-900 p-10'><Content /></div> };
