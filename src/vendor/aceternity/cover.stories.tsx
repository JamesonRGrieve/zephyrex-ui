// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Cover (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Cover } from './cover';

const meta: Meta<typeof Cover> = { title: 'Aceternity/Cover', component: Cover, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof Cover>;

export const Default: Story = {
  render: () => <h2 className='text-4xl font-semibold'>Build amazing websites <br /> at <Cover>warp speed</Cover></h2>,
};
