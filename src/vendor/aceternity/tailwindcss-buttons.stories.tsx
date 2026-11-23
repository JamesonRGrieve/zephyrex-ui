// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI TailwindcssButtons (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { ButtonsCard } from './tailwindcss-buttons';

const meta: Meta<typeof ButtonsCard> = {
  title: 'Aceternity/TailwindcssButtons',
  component: ButtonsCard,
  tags: ['autodocs'],
  
  
};
export default meta;
type Story = StoryObj<typeof ButtonsCard>;

export const Default: Story = {
  render: () => (
    <ButtonsCard>
      <button type='button' className='rounded-md bg-primary px-4 py-2 text-primary-foreground'>Inside a card</button>
    </ButtonsCard>
  ),
};
