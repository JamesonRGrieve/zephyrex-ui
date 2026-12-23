// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  PopoverBody,
  PopoverButton,
  PopoverCloseButton,
  PopoverContent,
  PopoverFooter,
  PopoverForm,
  PopoverHeader,
  PopoverLabel,
  PopoverRoot,
  PopoverSubmitButton,
  PopoverTextarea,
  PopoverTrigger,
} from './popover';

// A second label outside the content reports the shared note (hidden while a note is typed);
// layoutId exits never settle in happy-dom, so closing is observed through the cleared note.
// Motion writes the probe's opacity on its next frame, so each reading waits for it.
function NotePopover({ onSubmit = vi.fn() }: { onSubmit?: (note: string) => void }) {
  return (
    <PopoverRoot className='root-extra'>
      <p>outside</p>
      <PopoverLabel className='probe'>probe</PopoverLabel>
      <PopoverTrigger>Add note</PopoverTrigger>
      <PopoverContent>
        <PopoverForm onSubmit={onSubmit}>
          <PopoverTextarea />
          <PopoverFooter>
            <PopoverCloseButton />
            <PopoverSubmitButton />
          </PopoverFooter>
        </PopoverForm>
      </PopoverContent>
    </PopoverRoot>
  );
}

const probeOpacity = async (value: '0' | '1') =>
  waitFor(() => expect((screen.getByText('probe') as HTMLElement).style.opacity).toBe(value));

describe('Cult UI/Popover (vendored, unmodified)', () => {
  it('opens a note form from its trigger and submits the typed note', async () => {
    const onSubmit = vi.fn();
    const { container } = render(<NotePopover onSubmit={onSubmit} />);
    expect(container.firstElementChild).toHaveClass('root-extra');
    expect(screen.queryByRole('textbox')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Add note' }));
    const box = screen.getByRole('textbox');
    expect(box).toHaveFocus();
    fireEvent.change(box, { target: { value: 'Ship it' } });
    await probeOpacity('0');
    fireEvent.click(screen.getByRole('button', { name: 'Submit note' }));
    expect(onSubmit).toHaveBeenCalledWith('Ship it');
    await probeOpacity('1');
  });

  it.each([
    ['the close button', () => fireEvent.click(screen.getByRole('button', { name: 'Close popover' }))],
    ['Escape', () => fireEvent.keyDown(document, { key: 'Escape' })],
    ['an outside mousedown', () => fireEvent.mouseDown(screen.getByText('outside'))],
  ])('closes and clears the note on %s', async (_name, close) => {
    render(<NotePopover />);
    fireEvent.click(screen.getByRole('button', { name: 'Add note' }));
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'draft' } });
    fireEvent.mouseDown(screen.getByRole('textbox'));
    await probeOpacity('0');
    close();
    await waitFor(() => expect((screen.getByText('probe') as HTMLElement).style.opacity).toBe('1'));
  });

  it('lays out header, body and plain buttons', () => {
    const onClick = vi.fn();
    render(
      <PopoverRoot>
        <PopoverTrigger>Actions</PopoverTrigger>
        <PopoverContent>
          <PopoverHeader className='head'>Menu</PopoverHeader>
          <PopoverBody className='body'>
            <PopoverButton onClick={onClick}>Rename</PopoverButton>
          </PopoverBody>
        </PopoverContent>
      </PopoverRoot>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Actions' }));
    expect(screen.getByText('Menu')).toHaveClass('head');
    expect(screen.getByRole('button', { name: 'Rename' }).parentElement).toHaveClass('p-4', 'body');
    fireEvent.click(screen.getByRole('button', { name: 'Rename' }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('requires a PopoverRoot', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() => render(<PopoverTrigger>x</PopoverTrigger>)).toThrow('usePopover must be used within a PopoverProvider');
    vi.restoreAllMocks();
  });
});
