// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy CSSBox (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import CSSBox from './css-box';

const face = (label: string) => <div className='flex size-full items-center justify-center border bg-card text-card-foreground'>{label}</div>;

const meta: Meta<typeof CSSBox> = {
  title: 'Fancy/CSSBox',
  component: CSSBox,
  tags: ['autodocs'],
  argTypes: { draggable: { control: 'boolean' }, showBackface: { control: 'boolean' }, perspective: { control: { type: 'range', min: 200, max: 2000, step: 50 } } },
  args: {
    width: 160,
    height: 160,
    depth: 160,
    draggable: true,
    perspective: 800,
    faces: { front: face('Front'), back: face('Back'), left: face('Left'), right: face('Right'), top: face('Top'), bottom: face('Bottom') },
  },
  decorators: [(Story) => <div className='flex h-80 items-center justify-center'><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof CSSBox>;

export const Draggable: Story = {};
export const Flat: Story = { args: { depth: 40 } };
