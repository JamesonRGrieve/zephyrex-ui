// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored shadcn/ui Field (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSet } from './field';
import { Input } from './input';

const meta: Meta<typeof Field> = { title: 'shadcn/Field', component: Field, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof Field>;

export const Default: Story = {
  render: () => (
    <FieldSet className='w-80'>
      <FieldLegend>Profile</FieldLegend>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor='name'>Name</FieldLabel>
          <Input id='name' placeholder='Jordan Lee' />
          <FieldDescription>Shown on your public profile.</FieldDescription>
        </Field>
      </FieldGroup>
    </FieldSet>
  ),
};

export const WithError: Story = {
  render: () => (
    <Field data-invalid className='w-80'>
      <FieldLabel htmlFor='email'>Email</FieldLabel>
      <Input id='email' aria-invalid defaultValue='not-an-email' />
      <FieldError errors={[{ message: 'Enter a valid email address.' }]} />
    </Field>
  ),
};
