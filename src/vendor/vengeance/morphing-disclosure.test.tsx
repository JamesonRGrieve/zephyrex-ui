// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MoriphingDisclosure } from './morphing-disclosure';

// Upstream's header row is a clickable div, not a button.
const header = () => screen.getByText('Plugins').parentElement as HTMLElement;

describe('Vengeance UI/MoriphingDisclosure (vendored, unmodified)', () => {
  it('starts closed with the title, a default puzzle icon and a + marker', () => {
    const { container } = render(<MoriphingDisclosure id={1} title='Plugins' description='Extend the editor.' />);
    expect(screen.queryByText('Extend the editor.')).not.toBeInTheDocument();
    expect(header().querySelector('svg')).toBeInTheDocument();
    expect(screen.getByText('+')).toBeInTheDocument();
    expect(container.firstElementChild).not.toHaveClass('ring-1');
  });

  it('opens and closes the description on header clicks', async () => {
    const { container } = render(<MoriphingDisclosure id={1} title='Plugins' description='Extend the editor.' />);
    fireEvent.click(header());
    expect(screen.getByText('Extend the editor.')).toBeInTheDocument();
    expect(container.firstElementChild).toHaveClass('ring-1', 'rounded-md');
    fireEvent.click(header());
    await waitFor(() => expect(screen.queryByText('Extend the editor.')).not.toBeInTheDocument());
  });

  it('honours defaultOpen, a custom icon and the first/last rounding by id', () => {
    const { container, rerender } = render(
      <MoriphingDisclosure id={0} title='Plugins' description='Open.' defaultOpen icon={<span>★</span>} className='w-full' />,
    );
    expect(screen.getByText('Open.')).toBeInTheDocument();
    expect(screen.getByText('★')).toBeInTheDocument();
    expect(container.firstElementChild).toHaveClass('w-full', 'rounded-t-md');
    rerender(<MoriphingDisclosure id={3} title='Plugins' />);
    expect(container.firstElementChild).toHaveClass('rounded-b-md');
  });
});
