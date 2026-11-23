// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI StatefulButton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './stateful-button';

const meta: Meta<typeof Button> = { title: 'Aceternity/StatefulButton', component: Button, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
  render: () => <Button onClick={() => new Promise((resolve) => setTimeout(resolve, 1500))}>Send message</Button>,
};
