// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';
import { ContainerScroll } from './container-scroll-animation';

describe('Aceternity/ContainerScrollAnimation (vendored, unmodified)', () => {
  it('renders the title above the scrolling card', () => {
    render(
      <ContainerScroll titleComponent={<h2>Unfold</h2>}>
        <p>inside the card</p>
      </ContainerScroll>,
    );
    expect(screen.getByRole('heading', { name: 'Unfold' })).toBeInTheDocument();
    expect(screen.getByText('inside the card')).toBeInTheDocument();
  });
});
