// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Skeleton } from './skeleton';

describe('shadcn/Skeleton (vendored, unmodified)', () => {
  it('renders a pulsing placeholder', () => {
    const { container } = render(<Skeleton className='h-4 w-24' />);
    expect(container.firstElementChild?.className).toContain('animate-pulse');
  });
});
