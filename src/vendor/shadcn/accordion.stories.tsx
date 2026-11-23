// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored shadcn/ui Accordion (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from 'storybook/test';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './accordion';

const meta: Meta<typeof Accordion> = { title: 'shadcn/Accordion', component: Accordion, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof Accordion>;

const Items = () => (
  <>
    <AccordionItem value='a'>
      <AccordionTrigger>Is it accessible?</AccordionTrigger>
      <AccordionContent>Yes. It follows the WAI-ARIA design pattern.</AccordionContent>
    </AccordionItem>
    <AccordionItem value='b'>
      <AccordionTrigger>Is it styled?</AccordionTrigger>
      <AccordionContent>Yes. It uses the design tokens.</AccordionContent>
    </AccordionItem>
  </>
);

export const Single: Story = {
  render: () => (
    <Accordion type='single' collapsible className='w-80'>
      <Items />
    </Accordion>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Is it accessible?' }));
    await expect(canvas.getByText(/WAI-ARIA/)).toBeVisible();
  },
};

export const Multiple: Story = {
  render: () => (
    <Accordion type='multiple' defaultValue={['a', 'b']} className='w-80'>
      <Items />
    </Accordion>
  ),
};
