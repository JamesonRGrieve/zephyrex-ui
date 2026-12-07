// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import DefaultForm, {
  PopoverFormButton,
  PopoverFormCutOutLeftIcon,
  PopoverFormCutOutRightIcon,
  PopoverFormSeparator,
  PopoverFormSuccess,
} from './popover-form';

function Harness({ success = false, close = false }: { success?: boolean; close?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <p>outside</p>
      <output>{open ? 'open' : 'closed'}</output>
      <DefaultForm title='Feedback' open={open} setOpen={setOpen} showSuccess={success} showCloseButton={close} openChild={<label>Message<textarea /></label>} />
    </>
  );
}

describe('Cult UI/PopoverForm (vendored, unmodified)', () => {
  it('opens from its trigger and closes on an outside mousedown', () => {
    render(<Harness />);
    fireEvent.click(screen.getByRole('button', { name: 'Feedback' }));
    expect(screen.getByRole('status')).toHaveTextContent('open');
    expect(screen.getByRole('textbox', { name: 'Message' })).toBeInTheDocument();
    fireEvent.mouseDown(screen.getByRole('textbox', { name: 'Message' }));
    expect(screen.getByRole('status')).toHaveTextContent('open');
    fireEvent.mouseDown(screen.getByText('outside'));
    expect(screen.getByRole('status')).toHaveTextContent('closed');
  });

  it('shows the success state in place of the form', () => {
    render(<Harness success />);
    fireEvent.click(screen.getByRole('button', { name: 'Feedback' }));
    expect(screen.getByRole('heading', { name: 'Success' })).toBeInTheDocument();
    expect(screen.getByText('Thank you for your submission')).toBeInTheDocument();
    expect(screen.queryByRole('textbox')).toBeNull();
  });

  it('closes from the optional close button', () => {
    render(<Harness close />);
    fireEvent.click(screen.getByRole('button', { name: 'Feedback' }));
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.getByRole('status')).toHaveTextContent('closed');
  });

  it('renders the submit button, separator, icons and a custom success message', () => {
    const onSubmit = vi.fn((e: { preventDefault: () => void }) => e.preventDefault());
    const { rerender, container } = render(
      <form onSubmit={onSubmit}>
        <PopoverFormButton loading={false} text='Send' />
      </form>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Send' }));
    expect(onSubmit).toHaveBeenCalledOnce();
    rerender(
      <form>
        <PopoverFormButton loading text='Send' />
      </form>,
    );
    expect(container.querySelector('svg.animate-spin')).not.toBeNull();
    render(
      <>
        <PopoverFormSeparator width={100} />
        <PopoverFormCutOutLeftIcon />
        <PopoverFormCutOutRightIcon />
        <PopoverFormSuccess title='Sent' description='Thanks!' />
      </>,
    );
    expect(document.querySelector('svg[width="100"]')).not.toBeNull();
    expect(screen.getByRole('heading', { name: 'Sent' })).toBeInTheDocument();
    expect(screen.getByText('Thanks!')).toBeInTheDocument();
  });
});
