// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';
import { Meteors } from './meteors';

describe('Aceternity/Meteors (vendored, unmodified)', () => {
  it('renders the requested number of meteors', () => {
    const { container } = render(<Meteors number={7} className='mt-x' />);
    expect(container.querySelectorAll('.mt-x')).toHaveLength(7);
  });
});
