// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';
import { TracingBeam } from './tracing-beam';

describe('Aceternity/TracingBeam (vendored, unmodified)', () => {
  it('renders its content beside the beam', () => {
    const { container } = render(
      <TracingBeam className='tb-x'>
        <p>article</p>
      </TracingBeam>,
    );
    expect(screen.getByText('article')).toBeInTheDocument();
    expect(container.querySelector('svg')).not.toBeNull();
  });
});
