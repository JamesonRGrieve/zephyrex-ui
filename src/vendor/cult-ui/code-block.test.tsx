// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CodeBlock } from './code-block';

const tabs = [
  { label: 'pnpm', code: 'pnpm add x' },
  { label: 'npm', code: 'npm install x' },
];

describe('Cult UI/CodeBlock (vendored, unmodified)', () => {
  afterEach(() => vi.restoreAllMocks());

  it('renders a single snippet without a tab bar, and nothing without code', () => {
    const { container, rerender } = render(<CodeBlock code='echo hi' className='extra' />);
    expect(container.firstElementChild).toHaveClass('extra');
    expect(screen.queryByRole('tablist')).toBeNull();
    expect(container.querySelector('pre')).toHaveClass('rounded-2xl');
    expect(container.querySelector('code')).toHaveTextContent('echo hi');
    rerender(<CodeBlock />);
    expect(container.firstChild).toBeNull();
  });

  it('switches between tabs', async () => {
    const { container } = render(<CodeBlock tabs={tabs} />);
    expect(screen.getAllByRole('tab')).toHaveLength(2);
    expect(screen.getByRole('tab', { name: 'pnpm' })).toHaveAttribute('aria-selected', 'true');
    expect(container.querySelector('pre')).toHaveClass('rounded-b-2xl');
    fireEvent.click(screen.getByRole('tab', { name: 'npm' }));
    expect(screen.getByRole('tab', { name: 'npm' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: 'pnpm' })).toHaveAttribute('aria-selected', 'false');
    await waitFor(() => expect(container.querySelector('code')).toHaveTextContent('npm install x'));
  });

  it('copies the active snippet and resets the label after two seconds', async () => {
    const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined);
    render(<CodeBlock tabs={tabs} />);
    fireEvent.click(screen.getByRole('tab', { name: 'npm' }));
    fireEvent.click(screen.getByRole('button', { name: 'Copy code' }));
    await waitFor(() => expect(screen.getByText('Copied')).toBeInTheDocument());
    expect(writeText).toHaveBeenCalledWith('npm install x');
    await waitFor(() => expect(screen.getByText('Copy')).toBeInTheDocument(), { timeout: 3000 });
  });
});
