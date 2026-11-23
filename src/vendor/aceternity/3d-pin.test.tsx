// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';
import { PinContainer } from './3d-pin';

describe('Aceternity/ThreeDPin (vendored, unmodified)', () => {
  it('renders its content and links the pin title', () => {
    render(
      <PinContainer title='zephyrex.ca' href='https://zephyrex.ca'>
        <p>pinned</p>
      </PinContainer>,
    );
    expect(screen.getByText('pinned')).toBeInTheDocument();
    expect(screen.getAllByRole('link')[0]).toHaveAttribute('href', 'https://zephyrex.ca');
    expect(screen.getByText('zephyrex.ca')).toBeInTheDocument();
  });
});
