// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI ToolbarExpandable (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { Database, KeyRound, Rocket } from 'lucide-react';
import ToolbarExpandable from './toolbar-expandable';

const steps = [
  { id: 'db', title: 'Database', description: 'Provision a Postgres instance.', icon: Database, content: <p className='text-sm'>Region: ca-central-1</p> },
  { id: 'keys', title: 'API keys', description: 'Create a scoped key for the app.', icon: KeyRound, content: <p className='text-sm'>Scope: read/write</p> },
  { id: 'deploy', title: 'Deploy', description: 'Ship the first build.', icon: Rocket, content: <p className='text-sm'>Branch: main</p> },
];

const meta: Meta<typeof ToolbarExpandable> = {
  title: 'Cult UI/ToolbarExpandable',
  component: ToolbarExpandable,
  tags: ['autodocs'],
  args: { steps, badgeText: 'Setup' },
};
export default meta;
type Story = StoryObj<typeof ToolbarExpandable>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: /API keys/ }));
    await expect(await canvas.findByText('Create a scoped key for the app.')).toBeInTheDocument();
  },
};

export const NoBadge: Story = { args: { badgeText: undefined } };
