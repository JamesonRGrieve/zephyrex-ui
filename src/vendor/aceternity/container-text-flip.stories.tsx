// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI ContainerTextFlip (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { ContainerTextFlip } from './container-text-flip';


const meta: Meta<typeof ContainerTextFlip> = { title: 'Aceternity/ContainerTextFlip', component: ContainerTextFlip, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof ContainerTextFlip>;

export const Default: Story = {
  render: () => <h2 className='text-4xl font-bold'>Make your websites look 10x <ContainerTextFlip words={['better', 'modern', 'beautiful']} /></h2>,
};
