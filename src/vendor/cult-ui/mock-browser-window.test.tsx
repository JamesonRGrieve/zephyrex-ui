// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BrowserWindow } from './mock-browser-window';

const frame = (container: HTMLElement) => container.firstElementChild as HTMLElement;

describe('Cult UI/MockBrowserWindow (vendored, unmodified)', () => {
  it('renders a minimal macOS-style frame around its content', () => {
    const { container } = render(<BrowserWindow className='mx-auto'>Hello</BrowserWindow>);
    expect(frame(container)).toHaveClass('h-80', 'max-w-2xl', 'mx-auto');
    expect(screen.getByText('Hello')).toBeInTheDocument();
    const header = frame(container).firstElementChild as HTMLElement;
    expect(header).toHaveClass('bg-muted/20');
    expect(header.querySelectorAll('.rounded-full.bg-muted')).toHaveLength(3);
    expect(screen.queryByTitle('Secure')).toBeNull();
  });

  it('shows a secure address bar with the full header', () => {
    const { container } = render(<BrowserWindow headerStyle='full' variant='chrome' url='https://a.test' size='xl' />);
    expect(screen.getByText('https://a.test')).toBeInTheDocument();
    expect(screen.getByTitle('Secure')).toBeInTheDocument();
    expect(frame(container)).toHaveClass('h-[32rem]');
    expect(frame(container).firstElementChild).toHaveClass('overflow-hidden');
    expect(container.querySelectorAll('.bg-red-500')).toHaveLength(1);
  });

  it('uses the Safari address bar and coloured controls', () => {
    const { container } = render(<BrowserWindow headerStyle='full' variant='safari' />);
    expect(screen.getByText('https://example.com').parentElement).toHaveClass('rounded-lg');
    expect(container.querySelector('.bg-red-500.hover\\:bg-red-600')).not.toBeNull();
  });

  it.each(['left', 'right', 'top', 'bottom'] as const)('places the default sidebar on the %s', (position) => {
    render(<BrowserWindow showSidebar sidebarPosition={position} size='sm' />);
    expect(screen.getByText('Dashboard').parentElement).toHaveClass('text-primary');
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('renders custom sidebar items with icons and badges', () => {
    render(<BrowserWindow showSidebar sidebarItems={[{ label: 'Inbox', badge: 7, icon: <i>ic</i> }]} />);
    expect(screen.getByText('Inbox')).toBeInTheDocument();
    expect(screen.getByText('7')).toBeInTheDocument();
    expect(screen.getByText('ic')).toBeInTheDocument();
    expect(screen.queryByText('Dashboard')).toBeNull();
  });
});
