// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI deploy globe illustration (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { DemoGlobeVercel, DeployGlobe } from './illustration-globe-vercel';

const meta: Meta<typeof DeployGlobe> = {
  title: 'Cult UI/IllustrationGlobeVercel',
  component: DeployGlobe,
  tags: ['autodocs'],
  argTypes: { status: { control: 'inline-radio', options: ['deploying', 'deployed', 'error'] } },
  decorators: [
    (Story) => (
      <div className='w-[680px]'>
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof DeployGlobe>;

export const Deployed: Story = {};
export const Deploying: Story = { args: { status: 'deploying', accentColor: '#A855F7' } };
export const Failed: Story = { args: { status: 'error' } };
export const InfraIcons: Story = {
  args: {
    nodes: [
      { id: 'api', trajectory: [[2, 0], [2, 1], [2, 2]], icon: 'server' },
      { id: 'db', trajectory: [[-2, 0], [-2, 1], [-2, 2], [-2, 3]], icon: 'database' },
      { id: 'edge', trajectory: [[0, 0], [0, 1]], icon: 'shield' },
    ],
  },
};

export const Playground: Story = {
  render: () => <DemoGlobeVercel />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'error' }));
    await expect(canvas.getByText('failed')).toBeInTheDocument();
  },
};
