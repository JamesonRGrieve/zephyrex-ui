// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Typewriter } from './typewriter';

describe('Cult UI/Typewriter (vendored, unmodified)', () => {
  it('starts empty, with a blinking cursor', () => {
    const { container } = render(<Typewriter delay={0} texts={['one']} baseText='Hello ' />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.firstElementChild?.textContent).toBe('');
    expect(root.querySelector('.bg-neutral-900')).not.toBeNull();
  });

  it('types out the base text, then mounts the repeating line', async () => {
    const { container } = render(<Typewriter delay={0} texts={['alpha', 'beta']} baseText='Hi' />);
    const root = container.firstElementChild as HTMLElement;
    await waitFor(() => expect(root.firstElementChild?.textContent).toBe('Hi'), { timeout: 3000 });
    await waitFor(() => expect(root.querySelector('span.inline')).not.toBeNull(), { timeout: 3000 });
  });
});
