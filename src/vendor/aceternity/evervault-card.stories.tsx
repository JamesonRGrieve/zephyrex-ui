// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI EvervaultCard (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { EvervaultCard, generateRandomString } from './evervault-card';

const meta: Meta<typeof EvervaultCard> = { title: 'Aceternity/EvervaultCard', component: EvervaultCard, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof EvervaultCard>;

export const Default: Story = {
  render: () => <div className='relative mx-auto flex h-96 max-w-sm flex-col items-start border p-4'><EvervaultCard text='hover' /></div>,
};
