// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FaqAccordion } from './faq-accordion';

const items = [
  { question: 'Is it free?', answer: 'Yes, MIT.' },
  { question: 'Does it animate?', answer: <strong>Smoothly.</strong> },
];

const panelOf = (button: HTMLElement) => button.nextElementSibling as HTMLElement;

describe('Vengeance UI/FaqAccordion (vendored, unmodified)', () => {
  it('renders upstream copy by default', () => {
    render(<FaqAccordion />);
    expect(screen.getByRole('heading', { name: 'Vengeance UI FAQs' })).toBeInTheDocument();
    expect(screen.getAllByRole('button')).toHaveLength(5);
  });

  it('starts collapsed and opens one item at a time', () => {
    render(<FaqAccordion items={items} title='Help' />);
    const [first, second] = screen.getAllByRole('button') as [HTMLElement, HTMLElement];
    expect(first).toHaveAttribute('aria-expanded', 'false');
    expect(panelOf(first)).toHaveClass('grid-rows-[0fr]');
    expect(first).toHaveTextContent('+');

    fireEvent.click(first);
    expect(first).toHaveAttribute('aria-expanded', 'true');
    expect(panelOf(first)).toHaveClass('grid-rows-[1fr]');
    expect(first).toHaveTextContent('-');

    fireEvent.click(second);
    expect(first).toHaveAttribute('aria-expanded', 'false');
    expect(second).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Smoothly.').tagName).toBe('STRONG');
  });

  it('closes the open item when it is clicked again', () => {
    render(<FaqAccordion items={items} />);
    const first = screen.getByRole('button', { name: /Is it free/ });
    fireEvent.click(first);
    fireEvent.click(first);
    expect(first).toHaveAttribute('aria-expanded', 'false');
  });

  it('omits the heading when the title is empty', () => {
    render(<FaqAccordion items={items} title='' />);
    expect(screen.queryByRole('heading')).toBeNull();
  });
});
