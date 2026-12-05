// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI ExpandableScreen (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { ExpandableScreen, ExpandableScreenContent, ExpandableScreenTrigger } from './expandable-screen';

const meta: Meta<typeof ExpandableScreen> = {
  title: 'Cult UI/ExpandableScreen',
  component: ExpandableScreen,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof ExpandableScreen>;

const demo = (defaultExpanded = false) => (
  <ExpandableScreen defaultExpanded={defaultExpanded} layoutId='story-card'>
    <ExpandableScreenTrigger>
      <button type='button' className='rounded-full bg-indigo-600 px-6 py-3 text-white'>
        Book a demo
      </button>
    </ExpandableScreenTrigger>
    <ExpandableScreenContent className='bg-indigo-600'>
      <div className='p-12 text-white'>
        <h2 className='text-3xl font-semibold'>Let us show you around</h2>
        <p>Pick a time that suits you.</p>
      </div>
    </ExpandableScreenContent>
  </ExpandableScreen>
);

export const Default: Story = {
  render: () => demo(),
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(body.getByRole('button', { name: 'Book a demo' }));
    await expect(await body.findByText('Let us show you around')).toBeInTheDocument();
    await userEvent.click(body.getByRole('button', { name: 'Close' }));
  },
};
export const Expanded: Story = { render: () => demo(true) };
