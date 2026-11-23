// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI FileUpload (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { FileUpload } from './file-upload';

const meta: Meta<typeof FileUpload> = { title: 'Aceternity/FileUpload', component: FileUpload, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof FileUpload>;

export const Default: Story = {
  render: () => <div className='w-full max-w-xl'><FileUpload onChange={() => undefined} /></div>,
};
