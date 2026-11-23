// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI TracingBeam (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { TracingBeam } from './tracing-beam';

const meta: Meta<typeof TracingBeam> = {
  title: 'Aceternity/TracingBeam',
  component: TracingBeam,
  tags: ['autodocs'],
  
  
};
export default meta;
type Story = StoryObj<typeof TracingBeam>;

export const Default: Story = {
  render: () => (
    <TracingBeam className='px-6'>
      <div className='space-y-8'>
        {[1, 2, 3].map((n) => (
          <p key={n} className='text-sm text-muted-foreground'>Section {n}: the beam traces your scroll.</p>
        ))}
      </div>
    </TracingBeam>
  ),
};
