// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, render, screen, waitFor } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import BoxCarousel, { type BoxCarouselRef } from './box-carousel';

const ITEMS = [
  { id: '1', type: 'image' as const, src: '/1.png', alt: 'One' },
  { id: '2', type: 'image' as const, src: '/2.png', alt: 'Two' },
  { id: '3', type: 'image' as const, src: '/3.png', alt: 'Three' },
];

describe('Fancy/BoxCarousel (vendored, unmodified)', () => {
  it('announces itself as a carousel of its items', () => {
    render(<BoxCarousel items={ITEMS} width={100} height={100} />);
    expect(screen.getByLabelText('3D carousel with 3 items')).toHaveAttribute('aria-live', 'polite');
    expect(screen.getAllByAltText('One').length).toBeGreaterThan(0);
  });

  it('steps forward and back through its ref', async () => {
    const ref = createRef<BoxCarouselRef>();
    render(<BoxCarousel ref={ref} items={ITEMS} width={100} height={100} />);
    expect(ref.current?.getCurrentItemIndex()).toBe(0);
    act(() => ref.current?.next());
    await waitFor(() => expect(ref.current?.getCurrentItemIndex()).toBe(1));
    act(() => ref.current?.prev());
    await waitFor(() => expect(ref.current?.getCurrentItemIndex()).toBe(0));
  });
});
