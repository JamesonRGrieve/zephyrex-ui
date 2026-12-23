// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Draggable Card (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { DraggableCardBody, DraggableCardContainer } from './draggable-card';
import { SAMPLE_IMAGES } from './samples.fixture';

const meta: Meta<typeof DraggableCardBody> = { title: 'Aceternity/DraggableCard', component: DraggableCardBody, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof DraggableCardBody>;

export const Default: Story = {
  render: () => (
    <DraggableCardContainer className='relative flex min-h-[600px] w-full items-center justify-center overflow-clip'>
      {SAMPLE_IMAGES.slice(0, 3).map((src, index) => (
        <DraggableCardBody key={src} className={index === 0 ? 'absolute left-[20%] top-10 rotate-[-5deg]' : 'absolute left-[40%] top-24 rotate-[8deg]'}>
          <img src={src} alt={`Place ${index + 1}`} className='pointer-events-none relative z-10 h-80 w-80 object-cover' />
          <h3 className='mt-4 text-center text-2xl font-bold'>Place {index + 1}</h3>
        </DraggableCardBody>
      ))}
    </DraggableCardContainer>
  ),
};
