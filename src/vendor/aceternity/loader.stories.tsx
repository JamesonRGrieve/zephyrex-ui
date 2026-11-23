// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Loader (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { LoaderFive, LoaderFour, LoaderOne, LoaderThree, LoaderTwo } from './loader';

const meta: Meta<typeof LoaderOne> = { title: 'Aceternity/Loader', component: LoaderOne, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof LoaderOne>;

export const Default: Story = {
  render: () => <div className='flex flex-col items-center gap-8'><LoaderOne /><LoaderTwo /><LoaderThree /><LoaderFour text='Loading…' /><LoaderFive text='Generating chat…' /></div>,
};
