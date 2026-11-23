// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI ThreeDCard (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { CardBody, CardContainer, CardItem } from './3d-card';

const meta: Meta<typeof CardContainer> = {
  title: 'Aceternity/ThreeDCard',
  component: CardContainer,
  tags: ['autodocs'],
  
  
};
export default meta;
type Story = StoryObj<typeof CardContainer>;

export const Default: Story = {
  render: () => (
    <CardContainer>
      <CardBody className='h-64 w-80 rounded-xl border bg-card p-6'>
        <CardItem translateZ={50} className='text-xl font-bold'>Make things float</CardItem>
        <CardItem as='p' translateZ={60} className='text-sm text-muted-foreground'>Hover over the card.</CardItem>
      </CardBody>
    </CardContainer>
  ),
};
