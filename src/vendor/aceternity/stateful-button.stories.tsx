// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI StatefulButton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './stateful-button';

const meta: Meta<typeof Button> = { title: 'Aceternity/StatefulButton', component: Button, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof Button>;

const send = async (): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, 1500);
  });

export const Default: Story = {
  render: () => (
    // The vendored Button awaits onClick to show its loading state, though its type (ButtonHTMLAttributes) says void.
    // eslint-disable-next-line @typescript-eslint/no-misused-promises
    <Button onClick={send}>Send message</Button>
  ),
};
