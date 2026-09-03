// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives Accordion (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './accordion';

const meta: Meta<typeof Accordion> = {
  title: 'Motion Primitives/Accordion',
  component: Accordion,
  tags: ['autodocs'],
  argTypes: {
    className: { control: 'text' },
    expandedValue: { control: 'text' },
    transition: { control: 'object' },
    variants: { control: 'object' },
    onValueChange: { action: 'valueChange' },
  },
  args: {
    className: 'w-80 divide-y divide-border rounded-lg border border-border bg-card',
  },
};
export default meta;

type Story = StoryObj<typeof Accordion>;

const items = [
  { value: 'what', q: 'What is Zephyrex UI?', a: 'A cohesive, animated React component library.' },
  { value: 'engine', q: 'Which animation engines?', a: 'anime.js for imperative timelines and Motion for component-level animation.' },
  { value: 'license', q: 'What license?', a: 'AGPL-3.0-or-later — free and copyleft.' },
];

export const Default: Story = {
  render: (args) => (
    <Accordion {...args}>
      {items.map((item) => (
        <AccordionItem key={item.value} value={item.value} className='px-4'>
          <AccordionTrigger className='w-full py-3 text-left text-foreground'>{item.q}</AccordionTrigger>
          <AccordionContent className='pb-3 text-muted-foreground'>{item.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  ),
};

export const Separated: Story = {
  args: { className: 'flex w-80 flex-col gap-2' },
  render: (args) => (
    <Accordion {...args}>
      {items.map((item) => (
        <AccordionItem key={item.value} value={item.value} className='rounded-lg border border-border bg-muted px-4'>
          <AccordionTrigger className='w-full py-3 text-left font-medium text-foreground'>{item.q}</AccordionTrigger>
          <AccordionContent className='pb-3 text-sm text-muted-foreground'>{item.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  ),
};
