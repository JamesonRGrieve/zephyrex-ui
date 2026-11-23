// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ContainerTextFlip } from './container-text-flip';


describe('Aceternity/ContainerTextFlip (vendored, unmodified)', () => {
  it('shows the first word in its container', () => {
    const { container } = render(<ContainerTextFlip words={['better', 'modern']} className='ctf-x' />);
    expect(container.textContent).toContain('better');
    expect(container.querySelector('.ctf-x')).not.toBeNull();
  });
});
