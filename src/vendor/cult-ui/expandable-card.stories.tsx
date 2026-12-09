// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI ExpandableCard (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import {
  Expandable,
  ExpandableCard,
  ExpandableCardContent,
  ExpandableCardFooter,
  ExpandableCardHeader,
  ExpandableContent,
  ExpandableTrigger,
} from './expandable-card';

const meta: Meta<typeof Expandable> = {
  title: 'Cult UI/ExpandableCard',
  component: Expandable,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Expandable>;

export const ClickToExpand: Story = {
  render: () => (
    <Expandable expandDirection='both' expandBehavior='replace'>
      {({ isExpanded }) => (
        <ExpandableTrigger>
          <ExpandableCard collapsedSize={{ width: 320, height: 200 }} expandedSize={{ width: 420, height: 360 }}>
            <ExpandableCardHeader>
              <h3 className='font-semibold'>Design sync</h3>
              <span className='text-xs text-muted-foreground'>{isExpanded ? 'Hide' : 'Show'} agenda</span>
            </ExpandableCardHeader>
            <ExpandableCardContent>
              <p className='text-sm'>Thursday, 2 pm</p>
              <ExpandableContent preset='blur-md' stagger staggerChildren={0.1}>
                <p className='text-sm'>Token review</p>
                <p className='text-sm'>Motion audit</p>
                <p className='text-sm'>Release plan</p>
              </ExpandableContent>
            </ExpandableCardContent>
            <ExpandableCardFooter>
              <span className='text-xs'>Room 4</span>
            </ExpandableCardFooter>
          </ExpandableCard>
        </ExpandableTrigger>
      )}
    </Expandable>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Toggle expand' }));
    await expect(await canvas.findByText('Motion audit')).toBeInTheDocument();
  },
};

export const HoverToExpand: Story = {
  render: () => (
    <Expandable>
      <ExpandableCard hoverToExpand expandDelay={150} collapseDelay={300}>
        <ExpandableCardHeader>
          <h3 className='font-semibold'>Hover me</h3>
        </ExpandableCardHeader>
        <ExpandableCardContent>
          <ExpandableContent preset='slide-up'>
            <p className='text-sm'>Revealed on hover.</p>
          </ExpandableContent>
        </ExpandableCardContent>
      </ExpandableCard>
    </Expandable>
  ),
};
