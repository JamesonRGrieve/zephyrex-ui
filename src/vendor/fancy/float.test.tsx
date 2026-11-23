// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Float from './float';

describe('Fancy/Float (vendored, unmodified)', () => {
  it('renders its child in a floating wrapper', () => {
    const { container } = render(
      <Float className='float-x'>
        <p>floating</p>
      </Float>,
    );
    expect(screen.getByText('floating')).toBeInTheDocument();
    expect(container.firstElementChild).toHaveClass('float-x');
  });
});
