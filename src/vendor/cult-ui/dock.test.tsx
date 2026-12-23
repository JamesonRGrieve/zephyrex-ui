// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, fireEvent, render, renderHook, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DefaultDock, { Dock, DockCard, DockCardInner, DockDivider, useDock, useMousePosition } from './dock';

function Probe() {
  const { hovered } = useDock();
  return <output>{hovered ? 'hovered' : 'idle'}</output>;
}

const renderDock = () =>
  render(
    <Dock className='custom-dock'>
      <Probe />
      <DockCard id='1'>
        <DockCardInner src='/a.png' id='1'>
          <span>open icon</span>
        </DockCardInner>
      </DockCard>
      <DockDivider />
      <DockCard id='2'>
        <DockCardInner src='/b.png' id='2' />
      </DockCard>
    </Dock>,
  );

describe('Cult UI/Dock (vendored, unmodified)', () => {
  it('renders a card per child with its blurred and sharp images', () => {
    const { container } = renderDock();
    expect(DefaultDock).toBe(Dock);
    expect(container.firstElementChild).toHaveClass('custom-dock');
    expect(screen.getAllByRole('button')).toHaveLength(2);
    expect(container.querySelectorAll('img[src="/a.png"]')).toHaveLength(2);
    expect(container.querySelector('.cursor-ns-resize')).not.toBeNull();
  });

  it('tracks hover from pointer movement inside the dock', () => {
    const { container } = renderDock();
    const dock = container.firstElementChild as HTMLElement;
    expect(screen.getByRole('status')).toHaveTextContent('idle');
    fireEvent.mouseMove(dock, { clientX: 20 });
    expect(screen.getByRole('status')).toHaveTextContent('hovered');
    fireEvent.mouseLeave(dock);
    expect(screen.getByRole('status')).toHaveTextContent('idle');
  });

  it('opens a card on click, showing its open icon and indicator', async () => {
    const { container } = renderDock();
    const [first] = screen.getAllByRole('button');
    act(() => {
      fireEvent.click(first as HTMLElement);
    });
    expect(await screen.findByText('open icon')).toBeInTheDocument();
    expect(container.querySelector('.h-1\\.5.w-1\\.5')).not.toBeNull();
    act(() => {
      fireEvent.click(first as HTMLElement);
    });
    await waitFor(() => expect(screen.queryByText('open icon')).toBeNull());
  });

  it('exposes pointer coordinates as motion values', async () => {
    const { result } = renderHook(() => useMousePosition());
    expect(result.current.x.get()).toBe(0);
    act(() => {
      fireEvent.mouseMove(window, { clientX: 40, clientY: 30 });
    });
    await waitFor(() => expect(result.current.x.get()).toBe(40));
    expect(result.current.y.get()).toBe(30);
  });
});
