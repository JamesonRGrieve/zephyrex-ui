// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI HaloField (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { HaloField, HaloFieldContent, HaloFieldDescription, HaloFieldError, HaloFieldLabel } from './halo-field';

const meta: Meta<typeof HaloField> = {
  title: 'Cult UI/HaloField',
  component: HaloField,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof HaloField>;

export const Default: Story = {
  render: () => (
    <HaloField>
      <HaloFieldLabel htmlFor='halo-email'>Email</HaloFieldLabel>
      <input id='halo-email' className='rounded border px-2 py-1' />
      <HaloFieldDescription>We never share it.</HaloFieldDescription>
    </HaloField>
  ),
};

export const WithError: Story = {
  render: () => (
    <HaloField data-invalid>
      <HaloFieldContent>
        <HaloFieldLabel htmlFor='halo-name'>Name</HaloFieldLabel>
        <input id='halo-name' aria-invalid className='rounded border px-2 py-1' />
        <HaloFieldError>Name is required.</HaloFieldError>
      </HaloFieldContent>
    </HaloField>
  ),
};
