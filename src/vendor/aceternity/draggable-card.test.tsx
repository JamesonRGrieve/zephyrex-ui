// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DraggableCardBody, DraggableCardContainer } from './draggable-card';

describe('Aceternity/DraggableCard (vendored, unmodified)', () => {
  it('renders the card inside a perspective container', () => {
    const { container } = render(
      <DraggableCardContainer className='dc-x'>
        <DraggableCardBody className='body-x'>Card</DraggableCardBody>
      </DraggableCardContainer>,
    );
    expect(container.firstElementChild).toHaveClass('[perspective:3000px]', 'dc-x');
    expect(screen.getByText('Card').closest('.body-x')).not.toBeNull();
  });

  it('tilts under the pointer and settles on leave without errors', () => {
    render(<DraggableCardBody className='body-x'>Card</DraggableCardBody>);
    const card = screen.getByText('Card').closest('.body-x') as HTMLElement;
    expect(() => {
      fireEvent.mouseMove(card, { clientX: 40, clientY: 40 });
      fireEvent.mouseLeave(card);
      window.dispatchEvent(new Event('resize'));
    }).not.toThrow();
  });
});
