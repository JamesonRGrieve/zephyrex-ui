// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './accordion';

const renderAccordion = () =>
  render(
    <Accordion type='single' collapsible>
      <AccordionItem value='a'>
        <AccordionTrigger>First</AccordionTrigger>
        <AccordionContent>first body</AccordionContent>
      </AccordionItem>
      <AccordionItem value='b'>
        <AccordionTrigger>Second</AccordionTrigger>
        <AccordionContent>second body</AccordionContent>
      </AccordionItem>
    </Accordion>,
  );

describe('shadcn/Accordion (vendored, unmodified)', () => {
  it('starts collapsed and expands an item on click', async () => {
    renderAccordion();
    const trigger = screen.getByRole('button', { name: 'First' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('first body')).toBeInTheDocument();
  });

  it('keeps only one item open in single mode', async () => {
    renderAccordion();
    await userEvent.click(screen.getByRole('button', { name: 'First' }));
    await userEvent.click(screen.getByRole('button', { name: 'Second' }));
    expect(screen.getByRole('button', { name: 'First' })).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('button', { name: 'Second' })).toHaveAttribute('aria-expanded', 'true');
  });

  it('collapses an open item when collapsible', async () => {
    renderAccordion();
    const trigger = screen.getByRole('button', { name: 'First' });
    await userEvent.click(trigger);
    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });
});
