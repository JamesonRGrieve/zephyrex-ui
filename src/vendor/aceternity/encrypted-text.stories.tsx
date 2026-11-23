// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI EncryptedText (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { EncryptedText } from './encrypted-text';

const meta: Meta<typeof EncryptedText> = { title: 'Aceternity/EncryptedText', component: EncryptedText, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof EncryptedText>;

export const Default: Story = {
  render: () => <p className='text-2xl font-mono'><EncryptedText text='Welcome to the Matrix, Neo.' /></p>,
};
