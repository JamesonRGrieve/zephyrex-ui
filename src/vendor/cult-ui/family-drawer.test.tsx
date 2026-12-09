// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  FamilyDrawerAnimatedContent,
  FamilyDrawerAnimatedWrapper,
  FamilyDrawerButton,
  FamilyDrawerClose,
  FamilyDrawerContent,
  FamilyDrawerHeader,
  FamilyDrawerOverlay,
  FamilyDrawerPortal,
  FamilyDrawerRoot,
  FamilyDrawerSecondaryButton,
  FamilyDrawerTrigger,
  FamilyDrawerViewContent,
  useFamilyDrawer,
  type ViewsRegistry,
} from './family-drawer';

function Home() {
  const { setView } = useFamilyDrawer();
  return (
    <>
      <FamilyDrawerHeader icon={<span>icon</span>} title='Options' description='Manage it.' className='hdr' />
      <FamilyDrawerButton onClick={() => setView('remove')} className='primary'>
        Remove
      </FamilyDrawerButton>
      <FamilyDrawerButton onClick={() => setView('missing')}>Nowhere</FamilyDrawerButton>
    </>
  );
}

function Remove() {
  const { setView } = useFamilyDrawer();
  return (
    <FamilyDrawerSecondaryButton className='secondary' onClick={() => setView('default')}>
      Cancel
    </FamilyDrawerSecondaryButton>
  );
}

const views: ViewsRegistry = { default: Home, remove: Remove };

function Drawer(props: Omit<Parameters<typeof FamilyDrawerRoot>[0], 'children'>) {
  return (
    <FamilyDrawerRoot views={views} {...props}>
      <FamilyDrawerTrigger className='trig'>Open options</FamilyDrawerTrigger>
      <FamilyDrawerPortal>
        <FamilyDrawerOverlay className='overlay' />
        <FamilyDrawerContent className='panel'>
          <FamilyDrawerClose />
          <FamilyDrawerAnimatedWrapper className='wrap'>
            <FamilyDrawerAnimatedContent>
              <FamilyDrawerViewContent />
            </FamilyDrawerAnimatedContent>
          </FamilyDrawerAnimatedWrapper>
        </FamilyDrawerContent>
      </FamilyDrawerPortal>
    </FamilyDrawerRoot>
  );
}

describe('Cult UI/FamilyDrawer (vendored, unmodified)', () => {
  it('opens from its trigger onto the default view', () => {
    render(<Drawer />);
    expect(screen.queryByRole('dialog')).toBeNull();
    const trigger = screen.getByRole('button', { name: 'Open options' });
    expect(trigger).toHaveClass('rounded-full', 'trig');
    fireEvent.click(trigger);
    const dialog = screen.getByRole('dialog', { name: 'Options' });
    expect(dialog).toHaveClass('rounded-[36px]', 'panel');
    expect(screen.getByText('Manage it.')).toHaveClass('mt-3');
    expect(screen.getByText('icon').parentElement).toHaveClass('mt-[21px]', 'hdr');
    expect(dialog.querySelector('button.top-7')).toHaveAttribute('data-vaul-no-drag', '');
    expect(dialog.querySelector('.wrap')).toHaveClass('px-6');
  });

  it('moves between views, reports each change, and falls back to default for an unknown view', () => {
    const onViewChange = vi.fn();
    render(<Drawer defaultOpen onViewChange={onViewChange} />);
    fireEvent.click(screen.getByRole('button', { name: 'Remove' }));
    expect(onViewChange).toHaveBeenLastCalledWith('remove');
    // The outgoing view's exit copy re-renders from the shared context until its exit settles,
    // so the new view's controls can appear twice; act on the newest one.
    const cancel = screen.getAllByRole('button', { name: 'Cancel' }).at(-1) as HTMLElement;
    expect(cancel).toHaveClass('rounded-full', 'secondary');
    fireEvent.click(cancel);
    expect(onViewChange).toHaveBeenLastCalledWith('default');
    fireEvent.click(screen.getAllByRole('button', { name: 'Nowhere' }).at(-1) as HTMLElement);
    expect(onViewChange).toHaveBeenLastCalledWith('missing');
    expect(screen.getAllByRole('button', { name: 'Remove' }).length).toBeGreaterThan(0);
  });

  it('asks a controlled owner to close from the close button', () => {
    const onOpenChange = vi.fn();
    render(<Drawer open onOpenChange={onOpenChange} />);
    fireEvent.click(document.querySelector('button.top-7') as HTMLElement);
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('starts on a chosen view', () => {
    render(<Drawer defaultOpen defaultView='remove' />);
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeInTheDocument();
  });

  it('requires views and a root', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() =>
      render(
        <FamilyDrawerRoot defaultOpen>
          <FamilyDrawerViewContent />
        </FamilyDrawerRoot>,
      ),
    ).toThrow('FamilyDrawerViewContent requires views');
    expect(() => render(<FamilyDrawerViewContent views={views} />)).toThrow(/FamilyDrawer/);
    vi.restoreAllMocks();
  });
});
