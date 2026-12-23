// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI MoriphingDisclosure (MIT), unmodified (the export
// name keeps upstream's spelling). Upstream rounds the group's ends by `id` 0 and 3.
import type { Meta, StoryObj } from '@storybook/react';
import { Boxes, Brush, Puzzle, Zap } from 'lucide-react';
import { MoriphingDisclosure } from './morphing-disclosure';

const meta: Meta<typeof MoriphingDisclosure> = {
  title: 'Vengeance UI/MorphingDisclosure',
  component: MoriphingDisclosure,
  tags: ['autodocs'],
  args: { id: 1, title: 'Plugins', description: 'Extend the editor with community plugins.', defaultOpen: false },
};
export default meta;

type Story = StoryObj<typeof MoriphingDisclosure>;

export const Single: Story = {};

export const Open: Story = { args: { defaultOpen: true } };

export const Group: Story = {
  render: () => (
    <div className='w-80'>
      <MoriphingDisclosure id={0} title='Components' description='Every primitive, ready to compose.' icon={<Boxes size={16} />} />
      <MoriphingDisclosure id={1} title='Themes' description='Light, dark and brand tokens.' icon={<Brush size={16} />} />
      <MoriphingDisclosure id={2} title='Plugins' description='Extend the editor.' icon={<Puzzle size={16} />} />
      <MoriphingDisclosure id={3} title='Performance' description='Animations run on the compositor.' icon={<Zap size={16} />} />
    </div>
  ),
};
