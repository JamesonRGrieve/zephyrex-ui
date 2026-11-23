// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from './resizable';

describe('shadcn/Resizable (vendored, unmodified)', () => {
  it('renders panels separated by a focusable handle', () => {
    render(
      <ResizablePanelGroup direction='horizontal'>
        <ResizablePanel defaultSize={40}>one</ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={60}>two</ResizablePanel>
      </ResizablePanelGroup>,
    );
    expect(screen.getByText('one')).toBeInTheDocument();
    expect(screen.getByText('two')).toBeInTheDocument();
    expect(screen.getByRole('separator')).toHaveAttribute('tabindex', '0');
  });
});
