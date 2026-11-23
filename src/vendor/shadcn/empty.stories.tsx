// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored shadcn/ui Empty (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './button';
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from './empty';

const meta: Meta<typeof Empty> = { title: 'shadcn/Empty', component: Empty, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof Empty>;

export const NoProjects: Story = {
  render: () => (
    <Empty className='border'>
      <EmptyHeader>
        <EmptyMedia variant='icon'>📁</EmptyMedia>
        <EmptyTitle>No projects yet</EmptyTitle>
        <EmptyDescription>Create your first project to get started.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>Create project</Button>
      </EmptyContent>
    </Empty>
  ),
};
