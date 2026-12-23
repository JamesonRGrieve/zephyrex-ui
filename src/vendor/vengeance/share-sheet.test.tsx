// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { double } from '../../../tests/vendor-stubs';
import { ShareSheet } from './share-sheet';

const openSheet = () => {
  fireEvent.click(screen.getByRole('button', { name: 'Share' }));
  return screen.getByRole('dialog');
};

describe('Vengeance UI/ShareSheet (vendored, unmodified)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    Reflect.deleteProperty(navigator, 'clipboard');
  });

  it('opens a modal sheet that locks page scroll, and closes on Escape', () => {
    document.body.style.overflow = 'auto';
    render(<ShareSheet url='https://example.org/post' />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    const dialog = openSheet();
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(within(dialog).getByRole('heading', { name: 'Share' })).toBeInTheDocument();
    expect(document.body.style.overflow).toBe('hidden');
    for (const label of ['Copy Link', 'WhatsApp', 'Telegram', 'X', 'Instagram', 'More']) {
      expect(within(dialog).getByRole('button', { name: label })).toBeEnabled();
    }

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe('auto');
  });

  it('copies the link, reports it, and shows the copied view', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } });
    const onShare = vi.fn();
    render(<ShareSheet url='https://example.org/post' onShare={onShare} />);
    fireEvent.click(within(openSheet()).getByRole('button', { name: 'Copy Link' }));

    expect(await screen.findByRole('heading', { name: 'Link copied!' })).toBeInTheDocument();
    expect(writeText).toHaveBeenCalledWith('https://example.org/post');
    expect(onShare).toHaveBeenCalledWith({ channel: 'copy', url: 'https://example.org/post', message: '' });

    fireEvent.click(screen.getByRole('button', { name: 'Done' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('opens the X intent with the typed message in a new window', () => {
    const replace = vi.fn();
    const popup = { opener: {} as object | null, location: { replace } };
    vi.spyOn(window, 'open').mockReturnValue(double<Window>(popup));
    const onShare = vi.fn();
    render(<ShareSheet url='https://example.org/post' variant='message' onShare={onShare} />);
    const dialog = openSheet();

    fireEvent.change(within(dialog).getByRole('textbox', { name: 'Optional message' }), { target: { value: 'Look' } });
    expect(within(dialog).getByText('4/206')).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole('button', { name: 'X' }));

    expect(window.open).toHaveBeenCalledWith('', '_blank');
    expect(popup.opener).toBeNull();
    expect(replace).toHaveBeenCalledWith(
      `https://twitter.com/intent/tweet?url=${encodeURIComponent('https://example.org/post')}&text=Look`,
    );
    expect(onShare).toHaveBeenCalledWith({ channel: 'x', url: 'https://example.org/post', message: 'Look' });
  });

  it('says so when the pop-up is blocked', () => {
    vi.spyOn(window, 'open').mockReturnValue(null);
    const onShare = vi.fn();
    render(<ShareSheet url='https://example.org/post' onShare={onShare} />);
    fireEvent.click(within(openSheet()).getByRole('button', { name: 'Telegram' }));
    expect(screen.getByRole('status')).toHaveTextContent('Pop-up blocked. Allow pop-ups to share.');
    expect(onShare).not.toHaveBeenCalled();
  });

  it('refuses a non-http link: every channel but More is disabled', () => {
    render(<ShareSheet url='javascript:alert(1)' />);
    const dialog = openSheet();
    expect(within(dialog).getByRole('alert')).toHaveTextContent('Pass a valid http or https URL to share.');
    expect(within(dialog).getByRole('button', { name: 'Copy Link' })).toBeDisabled();
    expect(within(dialog).getByRole('button', { name: 'WhatsApp' })).toBeDisabled();
    expect(within(dialog).getByRole('button', { name: 'More' })).toBeEnabled();
  });

  it('renders a local QR code for the link under More → Share via QR', () => {
    render(<ShareSheet url='https://example.org/post' />);
    const dialog = openSheet();
    fireEvent.click(within(dialog).getByRole('button', { name: 'More' }));
    expect(within(dialog).getByRole('heading', { name: 'More Options' })).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole('button', { name: /Share via QR/ }));

    const qr = within(dialog).getByRole('img', { name: 'Scannable QR code for the shared link' });
    expect(qr.getAttribute('src')).toMatch(/^data:image\/svg\+xml;charset=utf-8,/);
    expect(decodeURIComponent(qr.getAttribute('src') ?? '')).toContain('<rect x="4" y="4" width="1" height="1"/>');
    expect(within(dialog).getByRole('button', { name: /Download QR/ })).toBeEnabled();

    fireEvent.click(within(dialog).getByRole('button', { name: 'Back to sharing' }));
    expect(within(dialog).getByRole('heading', { name: 'Share' })).toBeInTheDocument();
  });

  it('compact variant shows icon-only destinations', () => {
    const { baseElement } = render(<ShareSheet url='https://example.org/post' variant='compact' initialOpen />);
    expect(screen.getByRole('dialog')).toHaveClass('kss-sheet-compact');
    expect(baseElement.querySelector('.kss-label')).toBeNull();
    expect(screen.getByRole('button', { name: 'WhatsApp' })).toBeInTheDocument();
  });
});
