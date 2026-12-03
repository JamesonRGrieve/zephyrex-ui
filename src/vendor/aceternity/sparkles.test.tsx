// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SparklesCore } from './sparkles';

describe('Aceternity/Sparkles (vendored, unmodified)', () => {
  it('starts hidden, mounts the particle container once the engine is ready, then fades in', async () => {
    const { container } = render(<SparklesCore id='sparkles-test' className='sp-x' particleColor='#fff' />);
    const wrapper = container.firstElementChild as HTMLElement;
    expect(wrapper).toHaveClass('opacity-0', 'sp-x');
    await waitFor(() => expect(container.querySelector('#sparkles-test')).not.toBeNull());
    // Once tsparticles reports the container loaded, the wrapper fades in.
    await waitFor(() => expect(wrapper.style.opacity).toBe('1'), { timeout: 3000 });
  });
});
