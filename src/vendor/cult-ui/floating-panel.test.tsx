// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import FloatingPanel, {
  FloatingPanelBody,
  FloatingPanelButton,
  FloatingPanelCloseButton,
  FloatingPanelContent,
  FloatingPanelFooter,
  FloatingPanelForm,
  FloatingPanelHeader,
  FloatingPanelLabel,
  FloatingPanelRoot,
  FloatingPanelSubmitButton,
  FloatingPanelTextarea,
  FloatingPanelTrigger,
} from './floating-panel';

// A label outside the panel reports the shared note (hidden while one is typed);
// layoutId exits never settle in happy-dom, so closing is observed through the cleared note.
function NotePanel({ onSubmit = vi.fn() }: { onSubmit?: (note: string) => void }) {
  return (
    <FloatingPanelRoot className='root-extra'>
      <p>outside</p>
      <FloatingPanelLabel htmlFor='probe'>probe</FloatingPanelLabel>
      <FloatingPanelTrigger title='Add note'>Open</FloatingPanelTrigger>
      <FloatingPanelContent className='panel'>
        <FloatingPanelForm onSubmit={onSubmit}>
          <FloatingPanelBody className='body'>
            <FloatingPanelTextarea id='note' />
          </FloatingPanelBody>
          <FloatingPanelFooter className='foot'>
            <FloatingPanelCloseButton />
            <FloatingPanelSubmitButton />
          </FloatingPanelFooter>
        </FloatingPanelForm>
      </FloatingPanelContent>
    </FloatingPanelRoot>
  );
}

const probeOpacity = () => (screen.getByText('probe') as HTMLElement).style.opacity;

describe('Cult UI/FloatingPanel (vendored, unmodified)', () => {
  afterEach(() => vi.restoreAllMocks());

  it('opens a titled dialog just below its trigger', () => {
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ left: 40, bottom: 20 } as DOMRect);
    const { container } = render(<NotePanel />);
    expect(container.firstElementChild).toHaveClass('relative', 'root-extra');
    const trigger = screen.getByRole('button', { name: 'Open' });
    expect(trigger).toHaveAttribute('aria-haspopup', 'dialog');
    expect(screen.queryByRole('dialog')).toBeNull();
    fireEvent.click(trigger);
    const dialog = screen.getByRole('dialog', { name: 'Add note' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveClass('panel');
    expect(dialog.style.left).toBe('40px');
    expect(dialog.style.top).toBe('28px');
    expect(screen.getByRole('textbox')).toHaveFocus();
    expect(screen.getByRole('textbox').parentElement).toHaveClass('p-4', 'body');
  });

  it('submits the typed note and clears it', () => {
    const onSubmit = vi.fn();
    render(<NotePanel onSubmit={onSubmit} />);
    fireEvent.click(screen.getByRole('button', { name: 'Open' }));
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Remember the milk' } });
    expect(probeOpacity()).toBe('0');
    fireEvent.click(screen.getByRole('button', { name: 'Submit note' }));
    expect(onSubmit).toHaveBeenCalledWith('Remember the milk');
    expect(probeOpacity()).toBe('1');
  });

  it.each([
    ['the close button', () => fireEvent.click(screen.getByRole('button', { name: 'Close floating panel' }))],
    ['Escape', () => fireEvent.keyDown(document, { key: 'Escape' })],
    ['an outside mousedown', () => fireEvent.mouseDown(screen.getByText('outside'))],
  ])('closes and clears the note on %s', (_name, close) => {
    render(<NotePanel />);
    fireEvent.click(screen.getByRole('button', { name: 'Open' }));
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'draft' } });
    fireEvent.mouseDown(screen.getByRole('textbox'));
    expect(probeOpacity()).toBe('0');
    close();
    expect(probeOpacity()).toBe('1');
  });

  it('offers header, body and action buttons, and a compound default export', () => {
    const onClick = vi.fn();
    render(
      <FloatingPanel.Root>
        <FloatingPanel.Trigger title='Actions'>Menu</FloatingPanel.Trigger>
        <FloatingPanel.Content>
          <FloatingPanel.Header className='head'>Quick actions</FloatingPanel.Header>
          <FloatingPanel.Body>
            <FloatingPanel.Button onClick={onClick}>Archive</FloatingPanel.Button>
          </FloatingPanel.Body>
        </FloatingPanel.Content>
      </FloatingPanel.Root>,
    );
    expect(FloatingPanel.Header).toBe(FloatingPanelHeader);
    expect(FloatingPanel.Button).toBe(FloatingPanelButton);
    fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
    expect(screen.getByText('Quick actions')).toHaveClass('head');
    fireEvent.click(screen.getByRole('button', { name: 'Archive' }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('requires a FloatingPanelRoot', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() => render(<FloatingPanelTrigger title='x'>x</FloatingPanelTrigger>)).toThrow('useFloatingPanel must be used within a FloatingPanelProvider');
  });
});
