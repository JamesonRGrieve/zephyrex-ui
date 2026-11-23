// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI LinkPreview (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { LinkPreview } from './link-preview';

const meta: Meta<typeof LinkPreview> = { title: 'Aceternity/LinkPreview', component: LinkPreview, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof LinkPreview>;

export const Default: Story = {
  render: () => <p className='text-lg'>Built with <LinkPreview url='https://tailwindcss.com' isStatic imageSrc='data:image/gif;base64,R0lGODlhAQABAAAAACw='>Tailwind CSS</LinkPreview>.</p>,
};
