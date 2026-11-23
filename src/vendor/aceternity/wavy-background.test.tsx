// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';

import {afterAll, beforeAll, describe, expect, it} from 'vitest';
import { restoreStubs, stubCanvas } from '../../../tests/vendor-stubs';
import { WavyBackground } from './wavy-background';

beforeAll(() => {
  stubCanvas();
});
afterAll(() => {
  restoreStubs();
});

describe('Aceternity/WavyBackground (vendored, unmodified)', () => {
  it('renders its content over a wave canvas', () => {
    const { container } = render(
      <WavyBackground className='wv-x'>
        <p>waves</p>
      </WavyBackground>,
    );
    expect(screen.getByText('waves')).toBeInTheDocument();
    expect(container.querySelector('canvas')).not.toBeNull();
  });
});
