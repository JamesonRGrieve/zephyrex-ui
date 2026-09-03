// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives TransitionPanel (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { TransitionPanel } from './transition-panel';

const meta: Meta<typeof TransitionPanel> = {
  title: 'Motion Primitives/TransitionPanel',
  component: TransitionPanel,
  tags: ['autodocs'],
  argTypes: {
    activeIndex: { control: { type: 'range', min: 0, max: 2, step: 1 } },
    className: { control: 'text' },
    transition: { control: 'object' },
    variants: { control: 'object' },
  },
  args: {
    activeIndex: 0,
    className: 'w-80 overflow-hidden rounded-lg border border-border bg-card p-6',
    transition: { duration: 0.3 },
    variants: {
      enter: { opacity: 0, y: 20 },
      center: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -20 },
    },
  },
};
export default meta;

type Story = StoryObj<typeof TransitionPanel>;

const panels = [
  { title: 'Overview', body: 'A cohesive, animated React component library.' },
  { title: 'Features', body: 'anime.js and Motion engines, reduced-motion first.' },
  { title: 'Pricing', body: 'Free and copyleft under AGPL-3.0-or-later.' },
];

export const Steps: Story = {
  render: (args) => (
    <TransitionPanel {...args}>
      {panels.map((panel) => (
        <div key={panel.title} className='text-foreground'>
          <h3 className='mb-2 font-semibold'>{panel.title}</h3>
          <p className='text-muted-foreground'>{panel.body}</p>
        </div>
      ))}
    </TransitionPanel>
  ),
};

export const SecondActive: Story = {
  args: { activeIndex: 1 },
  render: (args) => (
    <TransitionPanel {...args}>
      {panels.map((panel) => (
        <div key={panel.title} className='text-foreground'>
          <h3 className='mb-2 font-semibold'>{panel.title}</h3>
          <p className='text-muted-foreground'>{panel.body}</p>
        </div>
      ))}
    </TransitionPanel>
  ),
};
