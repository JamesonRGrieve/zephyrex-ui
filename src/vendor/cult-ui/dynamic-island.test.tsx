// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import DefaultIsland, {
  DynamicContainer,
  DynamicDescription,
  DynamicDiv,
  DynamicIsland,
  DynamicIslandProvider,
  DynamicIslandSizePresets,
  DynamicTitle,
  damping,
  SIZE_PRESETS,
  stiffness,
  useDynamicIslandSize,
  useScheduledAnimations,
} from './dynamic-island';

function Probe() {
  const { state, setSize } = useDynamicIslandSize();
  return (
    <>
      <output>{`${state.size}<${state.previousSize}${state.isAnimating ? ' animating' : ''}`}</output>
      <button type='button' onClick={() => setSize(SIZE_PRESETS.TALL)}>
        tall
      </button>
      <button type='button' onClick={() => setSize(SIZE_PRESETS.DEFAULT)}>
        default
      </button>
    </>
  );
}

function SchedulerDemo() {
  useScheduledAnimations([
    { size: SIZE_PRESETS.COMPACT, delay: 10 },
    { size: SIZE_PRESETS.LONG, delay: 10 },
  ]);
  return null;
}

describe('Cult UI/DynamicIsland (vendored, unmodified)', () => {
  it('renders the island with its content inside the provider', () => {
    const { container } = render(
      <DynamicIslandProvider>
        <DefaultIsland id='island'>
          <DynamicContainer className='box'>
            <DynamicTitle className='title'>Timer</DynamicTitle>
            <DynamicDescription className='desc'>2:00 left</DynamicDescription>
            <DynamicDiv className='extra'>
              <span>icon</span>
            </DynamicDiv>
          </DynamicContainer>
        </DefaultIsland>
      </DynamicIslandProvider>,
    );
    expect(DefaultIsland).toBe(DynamicIsland);
    const island = container.querySelector('#island');
    expect(island).toHaveClass('bg-black', 'mx-auto');
    expect(island?.parentElement).toHaveClass('items-end', 'justify-center');
    expect(screen.getByRole('heading', { name: 'Timer' })).toHaveClass('title');
    expect(screen.getByText('2:00 left')).toHaveClass('desc');
    expect(screen.getByText('icon').parentElement).toHaveClass('extra');
  });

  it('changes size on request, ignoring a repeat of the current size', () => {
    render(
      <DynamicIslandProvider>
        <Probe />
      </DynamicIslandProvider>,
    );
    expect(screen.getByRole('status')).toHaveTextContent('default<empty');
    fireEvent.click(screen.getByRole('button', { name: 'default' }));
    expect(screen.getByRole('status')).toHaveTextContent('default<empty');
    fireEvent.click(screen.getByRole('button', { name: 'tall' }));
    expect(screen.getByRole('status')).toHaveTextContent('tall<default');
    // Going straight back to the previous size is ignored too.
    fireEvent.click(screen.getByRole('button', { name: 'default' }));
    expect(screen.getByRole('status')).toHaveTextContent('tall<default');
  });

  it('plays an initial animation queue, then stops animating', async () => {
    render(
      <DynamicIslandProvider
        initialSize={SIZE_PRESETS.EMPTY}
        initialAnimation={[
          { size: SIZE_PRESETS.DEFAULT, delay: 10 },
          { size: SIZE_PRESETS.LARGE, delay: 10 },
        ]}
      >
        <Probe />
      </DynamicIslandProvider>,
    );
    expect(screen.getByRole('status')).toHaveTextContent('empty<empty animating');
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/^large<default$/));
  });

  it('schedules animations from a child hook', async () => {
    render(
      <DynamicIslandProvider>
        <SchedulerDemo />
        <Probe />
      </DynamicIslandProvider>,
    );
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/^long<compact$/));
  });

  it('exports its spring constants and presets, and requires the provider', () => {
    expect([stiffness, damping]).toEqual([400, 30]);
    expect(DynamicIslandSizePresets[SIZE_PRESETS.DEFAULT]).toMatchObject({ width: 150, borderRadius: 46 });
    expect(DynamicIslandSizePresets[SIZE_PRESETS.MASSIVE].height).toBe(1900);
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() => render(<Probe />)).toThrow('useDynamicIslandSize must be used within a DynamicIslandProvider');
    vi.restoreAllMocks();
  });
});
