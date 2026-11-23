// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI ColourfulText (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import ColourfulText from './colourful-text';


const meta: Meta<typeof ColourfulText> = { title: 'Aceternity/ColourfulText', component: ColourfulText, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof ColourfulText>;

export const Default: Story = {
  render: () => <h2 className='text-4xl font-bold'>The best <ColourfulText text='components' /> you will ever use</h2>,
};
