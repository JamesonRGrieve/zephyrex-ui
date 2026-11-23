// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';

import {afterAll, beforeAll, describe, expect, it} from 'vitest';
import { restoreStubs, stubCanvas } from '../../../tests/vendor-stubs';
import { CardSpotlight } from './card-spotlight';

beforeAll(() => {
  stubCanvas();
});
afterAll(() => {
  restoreStubs();
});

describe('Aceternity/CardSpotlight (vendored, unmodified)', () => {
  it('renders its content and survives pointer movement', () => {
    const { container } = render(
      <CardSpotlight className='cs-x'>
        <p>spot</p>
      </CardSpotlight>,
    );
    expect(screen.getByText('spot')).toBeInTheDocument();
    const root = container.querySelector('.cs-x') as HTMLElement;
    expect(() => {
      fireEvent.mouseEnter(root);
      fireEvent.mouseMove(root, { clientX: 5, clientY: 5 });
      fireEvent.mouseLeave(root);
    }).not.toThrow();
  });
});
