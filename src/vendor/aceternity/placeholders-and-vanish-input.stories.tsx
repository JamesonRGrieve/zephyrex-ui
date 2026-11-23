// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI PlaceholdersAndVanishInput (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { PlaceholdersAndVanishInput } from './placeholders-and-vanish-input';

const meta: Meta<typeof PlaceholdersAndVanishInput> = { title: 'Aceternity/PlaceholdersAndVanishInput', component: PlaceholdersAndVanishInput, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof PlaceholdersAndVanishInput>;

export const Default: Story = {
  render: () => <PlaceholdersAndVanishInput placeholders={['What is a vanish input?', 'Who is Tyler Durden?']} onChange={() => undefined} onSubmit={(e) => e.preventDefault()} />,
};
