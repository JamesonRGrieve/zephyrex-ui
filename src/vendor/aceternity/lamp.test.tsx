// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';
import { LampContainer } from './lamp';

describe('Aceternity/Lamp (vendored, unmodified)', () => {
  it('renders its content under the lamp', () => {
    render(
      <LampContainer className='lamp-x'>
        <h2>Lit</h2>
      </LampContainer>,
    );
    expect(screen.getByRole('heading', { name: 'Lit' })).toBeInTheDocument();
    expect(document.querySelector('.lamp-x')).not.toBeNull();
  });
});
