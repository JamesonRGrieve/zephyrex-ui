// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AnimatedContainer } from './type-animate';

describe('Cult UI/TypeAnimate (vendored, unmodified)', () => {
  it('renders the black prompt pill with an empty line and a cursor', () => {
    const { container } = render(<AnimatedContainer />);
    expect(container.firstElementChild).toHaveClass('rounded-full', 'bg-black');
    expect(container.querySelector('.bg-neutral-900')).not.toBeNull();
    expect(container.querySelector('.font-bold')?.textContent).toBe('');
  });

  it('types "Create a " after its one-second delay', async () => {
    const { container } = render(<AnimatedContainer />);
    await waitFor(() => expect(container.querySelector('.font-bold')?.textContent).toContain('Create a'), { timeout: 4000 });
  });
});
