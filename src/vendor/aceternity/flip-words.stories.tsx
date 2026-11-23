// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI FlipWords (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { FlipWords } from './flip-words';


const meta: Meta<typeof FlipWords> = { title: 'Aceternity/FlipWords', component: FlipWords, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof FlipWords>;

export const Default: Story = {
  render: () => <p className='text-4xl font-semibold'>Build <FlipWords words={['better', 'cute', 'beautiful', 'modern']} /> websites</p>,
};
