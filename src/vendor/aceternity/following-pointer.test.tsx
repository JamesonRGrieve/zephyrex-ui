// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';
import { FollowerPointerCard } from './following-pointer';

describe('Aceternity/FollowingPointer (vendored, unmodified)', () => {
  it('renders its content and shows the pointer label on hover', () => {
    const { container } = render(
      <FollowerPointerCard title='Jordan'>
        <p>card</p>
      </FollowerPointerCard>,
    );
    expect(screen.getByText('card')).toBeInTheDocument();
    const root = container.firstElementChild as HTMLElement;
    fireEvent.mouseEnter(root);
    fireEvent.mouseMove(root, { clientX: 20, clientY: 20 });
    expect(screen.getByText('Jordan')).toBeInTheDocument();
  });
});
