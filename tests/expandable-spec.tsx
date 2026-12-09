// SPDX-License-Identifier: AGPL-3.0-or-later
// Shared behaviour spec for Cult UI's Expandable, which upstream ships byte-identical
// as both `expandable` and `expandable-card`; each vendored copy runs it.
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import type { ComponentProps } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type * as ExpandableModule from '../src/vendor/cult-ui/expandable';

export function describeExpandable(title: string, mod: typeof ExpandableModule): void {
  const {
    Expandable,
    ExpandableCard,
    ExpandableCardContent,
    ExpandableCardFooter,
    ExpandableCardHeader,
    ExpandableContent,
    ExpandableTrigger,
    useExpandable,
  } = mod;

  function Card(props: Partial<ComponentProps<typeof Expandable>> & { hover?: boolean; keepMounted?: boolean }) {
    const { hover = false, keepMounted = false, ...rest } = props;
    return (
      <Expandable {...rest}>
        {({ isExpanded }) => (
          <ExpandableTrigger>
            <ExpandableCard className='card' hoverToExpand={hover}>
              <ExpandableCardHeader className='head'>
                <h3>Release notes</h3>
                <span>{isExpanded ? 'open' : 'closed'}</span>
              </ExpandableCardHeader>
              <ExpandableCardContent className='content'>
                <ExpandableContent preset='blur-sm' keepMounted={keepMounted}>
                  <p>Details</p>
                </ExpandableContent>
              </ExpandableCardContent>
              <ExpandableCardFooter className='foot'>v1.0</ExpandableCardFooter>
            </ExpandableCard>
          </ExpandableTrigger>
        )}
      </Expandable>
    );
  }

  describe(`${title} (vendored, unmodified)`, () => {
    afterEach(() => vi.restoreAllMocks());

    it('lays out the card parts around collapsed content', () => {
      render(<Card />);
      expect(screen.getByText('closed')).toBeInTheDocument();
      expect(screen.queryByText('Details')).toBeNull();
      expect(screen.getByRole('heading', { name: 'Release notes' }).closest('.head')).toHaveClass('p-6');
      expect(screen.getByText('v1.0')).toHaveClass('foot', 'p-4');
      expect(document.querySelector('.content')).toHaveClass('flex-grow');
      expect(document.querySelector('.card')).toHaveClass('cursor-pointer');
    });

    it('toggles from the trigger by click and keyboard, firing the lifecycle callbacks', async () => {
      const onExpandStart = vi.fn();
      const onCollapseStart = vi.fn();
      render(<Card onExpandStart={onExpandStart} onCollapseStart={onCollapseStart} />);
      expect(onCollapseStart).toHaveBeenCalledOnce();
      const trigger = screen.getByRole('button', { name: 'Toggle expand' });
      expect(trigger).toHaveAttribute('tabindex', '0');
      fireEvent.click(trigger);
      expect(screen.getByText('open')).toBeInTheDocument();
      expect(screen.getByText('Details')).toBeInTheDocument();
      expect(onExpandStart).toHaveBeenCalledOnce();
      fireEvent.keyDown(trigger, { key: 'Enter' });
      expect(screen.getByText('closed')).toBeInTheDocument();
      await waitFor(() => expect(screen.queryByText('Details')).toBeNull());
      fireEvent.keyDown(trigger, { key: ' ' });
      expect(screen.getByText('open')).toBeInTheDocument();
      fireEvent.keyDown(trigger, { key: 'a' });
      expect(screen.getByText('open')).toBeInTheDocument();
    });

    it('follows a controlled expanded prop and reports toggles to onToggle', () => {
      const onToggle = vi.fn();
      const { rerender } = render(<Card expanded={false} onToggle={onToggle} />);
      fireEvent.click(screen.getByRole('button', { name: 'Toggle expand' }));
      expect(onToggle).toHaveBeenCalledOnce();
      expect(screen.getByText('closed')).toBeInTheDocument();
      rerender(<Card expanded onToggle={onToggle} />);
      expect(screen.getByText('open')).toBeInTheDocument();
    });

    it('keeps content mounted when asked', () => {
      render(<Card keepMounted />);
      expect(screen.getByText('Details')).toBeInTheDocument();
    });

    it('expands on hover when hoverToExpand is set', async () => {
      render(<Card hover />);
      act(() => fireEvent.pointerEnter(document.querySelector('.card') as Element, { pointerType: 'mouse' }));
      await waitFor(() => expect(screen.getByText('open')).toBeInTheDocument());
      act(() => fireEvent.pointerLeave(document.querySelector('.card') as Element, { pointerType: 'mouse' }));
      await waitFor(() => expect(screen.getByText('closed')).toBeInTheDocument());
    });

    it('staggers children and exposes the context through useExpandable', () => {
      function Probe() {
        const { expandDirection, expandBehavior } = useExpandable();
        return <output>{`${expandDirection}/${expandBehavior}`}</output>;
      }
      render(
        <Expandable expanded expandDirection='both' expandBehavior='push'>
          <Probe />
          <ExpandableContent stagger staggerChildren={0.05}>
            <p>One</p>
            <p>Two</p>
          </ExpandableContent>
        </Expandable>,
      );
      expect(screen.getByRole('status')).toHaveTextContent('both/push');
      expect(screen.getByText('One').parentElement?.parentElement).toContainElement(screen.getByText('Two'));
    });
  });
}
