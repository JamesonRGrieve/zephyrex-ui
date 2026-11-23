// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LoaderFive, LoaderFour, LoaderOne, LoaderThree, LoaderTwo } from './loader';

describe('Aceternity/Loader (vendored, unmodified)', () => {
  it('renders each loader, with the text ones showing their label', () => {
    const { container } = render(
      <>
        <LoaderOne />
        <LoaderTwo />
        <LoaderThree />
        <LoaderFour text='Fetching' />
        <LoaderFive text='Thinking' />
      </>,
    );
    expect(container.textContent).toContain('Fetching');
    expect(container.textContent?.replace(/\s/g, '')).toContain('Thinking');
  });
});
