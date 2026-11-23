// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI AnimatedBeam (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { useRef } from 'react';
import { AnimatedBeam, type AnimatedBeamProps } from './animated-beam';

const meta: Meta<typeof AnimatedBeam> = {
  title: 'Magic UI/AnimatedBeam',
  component: AnimatedBeam,
  tags: ['autodocs'],
  argTypes: {
    curvature: { control: { type: 'range', min: -200, max: 200, step: 5 } },
    reverse: { control: 'boolean' },
    duration: { control: { type: 'range', min: 1, max: 10, step: 0.5 } },
    delay: { control: { type: 'range', min: 0, max: 5, step: 0.25 } },
    pathColor: { control: 'color' },
    pathWidth: { control: { type: 'range', min: 1, max: 8, step: 1 } },
    pathOpacity: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
    gradientStartColor: { control: 'color' },
    gradientStopColor: { control: 'color' },
    startXOffset: { control: { type: 'range', min: -50, max: 50, step: 1 } },
    startYOffset: { control: { type: 'range', min: -50, max: 50, step: 1 } },
    endXOffset: { control: { type: 'range', min: -50, max: 50, step: 1 } },
    endYOffset: { control: { type: 'range', min: -50, max: 50, step: 1 } },
  },
  args: {
    curvature: 0,
    reverse: false,
    duration: 5,
    delay: 0,
    pathColor: 'gray',
    pathWidth: 2,
    pathOpacity: 0.2,
    gradientStartColor: '#ffaa40',
    gradientStopColor: '#9c40ff',
  },
};
export default meta;

type Story = StoryObj<typeof AnimatedBeam>;

const Demo = (args: Partial<AnimatedBeamProps>) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const fromRef = useRef<HTMLDivElement>(null);
  const toRef = useRef<HTMLDivElement>(null);
  return (
    <div ref={containerRef} className='relative flex h-64 w-full items-center justify-between rounded-xl bg-muted p-10'>
      <div ref={fromRef} className='z-10 size-12 rounded-full bg-primary text-primary-foreground' />
      <div ref={toRef} className='z-10 size-12 rounded-full bg-secondary text-secondary-foreground' />
      <AnimatedBeam {...args} containerRef={containerRef} fromRef={fromRef} toRef={toRef} />
    </div>
  );
};

export const Straight: Story = {
  render: (args) => <Demo {...args} />,
};

export const Curved: Story = {
  args: { curvature: 75 },
  render: (args) => <Demo {...args} />,
};

export const Reverse: Story = {
  args: { reverse: true, curvature: -60 },
  render: (args) => <Demo {...args} />,
};
