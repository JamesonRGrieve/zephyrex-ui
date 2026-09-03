// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './accordion';

function Basic() {
  return (
    <Accordion className='w-64'>
      <AccordionItem value='first'>
        <AccordionTrigger>First question</AccordionTrigger>
        <AccordionContent>First answer</AccordionContent>
      </AccordionItem>
      <AccordionItem value='second'>
        <AccordionTrigger>Second question</AccordionTrigger>
        <AccordionContent>Second answer</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

describe('Motion Primitives/Accordion (vendored, unmodified)', () => {
  it('renders triggers and keeps content collapsed until expanded', () => {
    render(<Basic />);
    expect(screen.getByRole('button', { name: 'First question' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Second question' })).toBeInTheDocument();
    expect(screen.queryByText('First answer')).not.toBeInTheDocument();
  });

  it('expands the clicked item and toggles aria-expanded', () => {
    render(<Basic />);
    const trigger = screen.getByRole('button', { name: 'First question' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(trigger);
    expect(screen.getByText('First answer')).toBeInTheDocument();
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
  });

  it('collapses the previously open item when another opens (single-open)', () => {
    render(<Basic />);
    const first = screen.getByRole('button', { name: 'First question' });
    const second = screen.getByRole('button', { name: 'Second question' });
    fireEvent.click(first);
    expect(first).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(second);
    expect(screen.getByText('Second answer')).toBeInTheDocument();
    expect(second).toHaveAttribute('aria-expanded', 'true');
    expect(first).toHaveAttribute('aria-expanded', 'false');
  });

  it('marks the container as a vertical orientation region', () => {
    const { container } = render(<Basic />);
    expect(container.querySelector('[aria-orientation="vertical"]')).toBeTruthy();
  });
});
