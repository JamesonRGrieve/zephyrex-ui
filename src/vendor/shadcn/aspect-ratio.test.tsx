// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AspectRatio } from './aspect-ratio';

describe('shadcn/AspectRatio (vendored, unmodified)', () => {
  it('pads its wrapper to the requested ratio', () => {
    const { container } = render(
      <AspectRatio ratio={2}>
        <p>inside</p>
      </AspectRatio>,
    );
    expect(screen.getByText('inside')).toBeInTheDocument();
    expect((container.firstElementChild as HTMLElement).style.paddingBottom).toBe('50%');
  });
});
