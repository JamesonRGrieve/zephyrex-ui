// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI ExpandableBentoGrid (MIT), unmodified. Click a
// card to expand it; Escape or a click outside closes it.
import type { Meta, StoryObj } from '@storybook/react';
import { Database, Lock as LockIcon, Search, Workflow } from 'lucide-react';
import { expect, userEvent, within } from 'storybook/test';
import ExpandableBentoGrid from './expandable-bento-grid';

const meta: Meta<typeof ExpandableBentoGrid> = {
  title: 'Vengeance UI/ExpandableBentoGrid',
  component: ExpandableBentoGrid,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: {
    items: [
      {
        id: 1,
        title: 'Search',
        subtitle: 'Find anything in milliseconds',
        description: 'Full-text search across every document.',
        icon: <Search className='size-6' />,
        content: <p>Indexes update as you type, with typo tolerance and filters on every field.</p>,
      },
      {
        id: 2,
        title: 'Storage',
        subtitle: 'Replicated by default',
        description: 'Three copies in two regions.',
        icon: <Database className='size-6' />,
        content: <p>Every write is mirrored before it is acknowledged.</p>,
      },
      {
        id: 3,
        title: 'Automations',
        subtitle: 'No-code workflows',
        description: 'Trigger, transform, deliver.',
        icon: <Workflow className='size-6' />,
        content: <p>Chain steps visually and run them on a schedule or on events.</p>,
      },
      {
        id: 4,
        title: 'Security',
        subtitle: 'SSO and audit logs',
        description: 'Every access is recorded.',
        icon: <LockIcon className='size-6' />,
        content: <p>Bring your identity provider; export the audit log any time.</p>,
      },
    ],
  },
};
export default meta;

type Story = StoryObj<typeof ExpandableBentoGrid>;

export const Default: Story = {};

export const Expanded: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByText('Replicated by default'));
    await expect(await canvas.findByText('Every write is mirrored before it is acknowledged.')).toBeInTheDocument();
  },
};
