// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  ExpandableScreen,
  ExpandableScreenBackground,
  ExpandableScreenContent,
  ExpandableScreenTrigger,
  useExpandableScreen,
} from './expandable-screen';

const tree = (props: Partial<Parameters<typeof ExpandableScreen>[0]> = {}) => (
  <ExpandableScreen {...props}>
    <ExpandableScreenBackground trigger={<span>Closed bg</span>} content={<span>Open bg</span>} />
    <ExpandableScreenTrigger>
      <span>Open me</span>
    </ExpandableScreenTrigger>
    <ExpandableScreenContent>
      <p>Full screen</p>
    </ExpandableScreenContent>
  </ExpandableScreen>
);

describe('Cult UI/ExpandableScreen (vendored, unmodified)', () => {
  it('expands from the trigger, locks scroll, and collapses from Close', async () => {
    const onExpandChange = vi.fn();
    render(tree({ onExpandChange }));
    expect(screen.getByText('Closed bg')).toBeInTheDocument();
    expect(screen.queryByText('Full screen')).toBeNull();
    fireEvent.click(screen.getByText('Open me'));
    expect(screen.getByText('Full screen')).toBeInTheDocument();
    expect(screen.getByText('Open bg')).toBeInTheDocument();
    expect(onExpandChange).toHaveBeenLastCalledWith(true);
    expect(document.body.style.overflow).toBe('hidden');
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onExpandChange).toHaveBeenLastCalledWith(false);
    expect(document.body.style.overflow).toBe('unset');
    // The trigger and closed background come back; the full-screen layer's
    // shared-layout exit never settles under happy-dom, so it is not asserted.
    expect(await screen.findByText('Open me')).toBeInTheDocument();
    expect(screen.getByText('Closed bg')).toBeInTheDocument();
  });

  it('can start expanded, without a close button or scroll lock', () => {
    document.body.style.overflow = 'auto';
    render(
      <ExpandableScreen defaultExpanded lockScroll={false} contentRadius='8px'>
        <ExpandableScreenContent showCloseButton={false} className='bg-black'>
          <p>Shown</p>
        </ExpandableScreenContent>
      </ExpandableScreen>,
    );
    expect(screen.getByText('Shown')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Close' })).toBeNull();
    expect(document.body.style.overflow).toBe('auto');
    expect((screen.getByText('Shown').closest('.bg-black') as HTMLElement).style.borderRadius).toBe('8px');
  });

  it('renders no background when nothing matches the state', () => {
    const { container } = render(
      <ExpandableScreen>
        <ExpandableScreenBackground content={<span>Only open</span>} />
      </ExpandableScreen>,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it('throws when the hook is used outside the root', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const Probe = () => {
      useExpandableScreen();
      return null;
    };
    expect(() => render(<Probe />)).toThrow('useExpandableScreen must be used within an ExpandableScreen');
    vi.restoreAllMocks();
  });
});
