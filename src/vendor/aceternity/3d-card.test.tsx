// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';
import { CardBody, CardContainer, CardItem } from './3d-card';

describe('Aceternity/ThreeDCard (vendored, unmodified)', () => {
  it('renders items inside the 3D body', () => {
    render(
      <CardContainer containerClassName='cc-x'>
        <CardBody className='cb-x'>
          <CardItem as='h3' translateZ={20}>Title</CardItem>
        </CardBody>
      </CardContainer>,
    );
    expect(screen.getByRole('heading', { name: 'Title' })).toBeInTheDocument();
    expect(document.querySelector('.cc-x')).not.toBeNull();
    expect(document.querySelector('.cb-x')).not.toBeNull();
  });

  it('tilts with the pointer without throwing', () => {
    render(
      <CardContainer className='inner-x'>
        <CardBody>
          <CardItem>x</CardItem>
        </CardBody>
      </CardContainer>,
    );
    const inner = document.querySelector('.inner-x') as HTMLElement;
    expect(() => {
      fireEvent.mouseEnter(inner);
      fireEvent.mouseMove(inner, { clientX: 10, clientY: 10 });
      fireEvent.mouseLeave(inner);
    }).not.toThrow();
  });
});
