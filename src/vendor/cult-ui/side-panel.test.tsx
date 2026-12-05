// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import DefaultPanel, { SidePanel } from './side-panel';

function Harness() {
  const [open, setOpen] = useState(false);
  return (
    <SidePanel
      panelOpen={open}
      handlePanelOpen={() => setOpen((o) => !o)}
      renderButton={(toggle) => (
        <button type='button' onClick={toggle}>
          Toggle
        </button>
      )}
    >
      <p>Inside</p>
    </SidePanel>
  );
}

describe('Cult UI/SidePanel (vendored, unmodified)', () => {
  it('hides its children until opened through the rendered button', async () => {
    render(<Harness />);
    expect(screen.queryByText('Inside')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Toggle' }));
    expect(await screen.findByText('Inside')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Toggle' }));
    await waitFor(() => expect(screen.queryByText('Inside')).toBeNull());
  });

  it('passes handlePanelOpen to renderButton and keeps a custom class', () => {
    const handle = vi.fn();
    const { container } = render(
      <DefaultPanel panelOpen handlePanelOpen={handle} className='bg-red-900' renderButton={(toggle) => <button type='button' onClick={toggle}>Go</button>}>
        <span>Body</span>
      </DefaultPanel>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Go' }));
    expect(handle).toHaveBeenCalledOnce();
    expect(screen.getByText('Body')).toBeInTheDocument();
    expect(container.querySelector('.bg-red-900')).not.toBeNull();
  });

  it('renders without a button', () => {
    render(<SidePanel panelOpen handlePanelOpen={() => undefined}>Only body</SidePanel>);
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByText('Only body')).toBeInTheDocument();
  });
});
