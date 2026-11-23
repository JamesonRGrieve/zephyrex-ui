// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Timeline (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Timeline } from './timeline';


const meta: Meta<typeof Timeline> = { title: 'Aceternity/Timeline', component: Timeline, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof Timeline>;

export const Default: Story = {
  render: () => <Timeline data={[{ title: '2024', content: <p>Launched the library.</p> }, { title: '2025', content: <p>Shipped 200 components.</p> }, { title: '2026', content: <p>Homologated everything.</p> }]} />,
};
