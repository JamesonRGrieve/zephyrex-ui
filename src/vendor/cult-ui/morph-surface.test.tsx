// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MorphSurface } from './morph-surface';

const placeholder = "What's on your mind?";
const box = () => screen.queryByPlaceholderText(placeholder);
const open = () => fireEvent.click(screen.getByRole('button', { name: 'Feedback' }));

describe('Cult UI/MorphSurface (vendored, unmodified)', () => {
  afterEach(() => vi.restoreAllMocks());

  it('rests as a dock with a feedback trigger', () => {
    const { container } = render(<MorphSurface className='surface' />);
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass('flex', 'surface');
    expect(root.style.width).toBe('360px');
    expect(root.style.height).toBe('200px');
    expect(screen.getByText('Morph Surface')).toBeInTheDocument();
    expect(box()).toBeNull();
    expect(container.querySelector('form')?.style.pointerEvents).toBe('none');
  });

  it('opens a focused, required message box and closes it on Escape', async () => {
    const onOpen = vi.fn();
    const onClose = vi.fn();
    const { container } = render(<MorphSurface onOpen={onOpen} onClose={onClose} />);
    open();
    expect(onOpen).toHaveBeenCalledOnce();
    const textarea = box() as HTMLTextAreaElement;
    expect(textarea).toBeRequired();
    expect(textarea).toHaveAttribute('name', 'message');
    await waitFor(() => expect(textarea).toHaveFocus());
    expect(container.querySelector('form')?.style.pointerEvents).toBe('all');
    expect(screen.getByText('Enter').tagName).toBe('KBD');
    fireEvent.keyDown(textarea, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledOnce();
    await waitFor(() => expect(box()).toBeNull());
  });

  it('submits the message with Cmd+Enter, then shows a brief success check', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    const onSuccess = vi.fn();
    render(<MorphSurface onSubmit={onSubmit} onSuccess={onSuccess} />);
    open();
    const textarea = box() as HTMLTextAreaElement;
    fireEvent.change(textarea, { target: { value: 'Love it' } });
    fireEvent.keyDown(textarea, { key: 'Enter', metaKey: true });
    await waitFor(() => expect(onSuccess).toHaveBeenCalledOnce());
    expect((onSubmit.mock.calls[0]?.[0] as FormData).get('message')).toBe('Love it');
    expect(await screen.findByTitle('Icon Check')).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByTitle('Icon Check')).toBeNull(), { timeout: 3000 });
  });

  it('logs a failed submission and stays open', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const onSuccess = vi.fn();
    render(<MorphSurface onSubmit={vi.fn().mockRejectedValue(new Error('offline'))} onSuccess={onSuccess} />);
    open();
    fireEvent.change(box() as HTMLTextAreaElement, { target: { value: 'x' } });
    fireEvent.submit((box() as HTMLTextAreaElement).form as HTMLFormElement);
    await waitFor(() => expect(error).toHaveBeenCalledWith('Form submission error:', expect.any(Error)));
    expect(onSuccess).not.toHaveBeenCalled();
    expect(box()).toBeInTheDocument();
  });

  it('closes on a click that starts and ends outside', async () => {
    render(
      <>
        <p>outside</p>
        <MorphSurface />
      </>,
    );
    open();
    fireEvent.pointerDown(box() as HTMLElement);
    fireEvent.click(box() as HTMLElement);
    expect(box()).toBeInTheDocument();
    fireEvent.pointerDown(screen.getByText('outside'));
    fireEvent.click(screen.getByText('outside'));
    await waitFor(() => expect(box()).toBeNull());
  });

  it('asks a controlled owner to toggle', () => {
    const onOpenChange = vi.fn();
    const { rerender } = render(<MorphSurface isOpen={false} onOpenChange={onOpenChange} />);
    open();
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(box()).toBeNull();
    rerender(<MorphSurface isOpen onOpenChange={onOpenChange} />);
    fireEvent.keyDown(box() as HTMLElement, { key: 'Escape' });
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
  });

  it('accepts custom trigger, content and indicator renderers', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    render(
      <MorphSurface
        onSubmit={onSubmit}
        renderIndicator={({ isOpen }) => <span>{isOpen ? 'dot-open' : 'dot-closed'}</span>}
        // The surface itself also opens on click, and the render-prop onClick toggles, so a
        // custom trigger must stop the click there or the two toggles cancel out (upstream quirk).
        renderTrigger={({ onClick }) => (
          <button
            type='button'
            onClick={(event) => {
              event.stopPropagation();
              onClick();
            }}
          >
            Talk to us
          </button>
        )}
        renderContent={({ onSubmit: send, onClose }) => (
          <>
            <button
              type='button'
              onClick={() => {
                void send(new FormData());
              }}
            >
              Send custom
            </button>
            <button type='button' onClick={onClose}>
              Dismiss
            </button>
          </>
        )}
      />,
    );
    expect(screen.getByText('dot-closed')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Talk to us' }));
    expect(screen.getByText('dot-open')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Send custom' }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledOnce());
    await waitFor(() => expect(screen.getByText('dot-closed')).toBeInTheDocument());
  });
});
