// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI CardStack (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { CardStack } from './card-stack';
import { SAMPLE_PEOPLE } from './samples.fixture';

const meta: Meta<typeof CardStack> = { title: 'Aceternity/CardStack', component: CardStack, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof CardStack>;

export const Default: Story = {
  render: () => <div className='flex h-72 items-center justify-center'><CardStack items={SAMPLE_PEOPLE.map((p) => ({ id: p.id, name: p.name, designation: p.designation, content: <p>{p.name} keeps shipping.</p> }))} /></div>,
};
