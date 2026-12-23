// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ImageTrail } from './image-trail';

const images = ['/1.jpg', { src: '/2.jpg', alt: 'Second' }, '/3.jpg'];
const trail = (container: HTMLElement) => [...container.querySelectorAll('img')].map((img) => img.getAttribute('src'));

describe('Vengeance UI/ImageTrail (vendored, unmodified)', () => {
  it('renders its children over an empty overlay', () => {
    const { container } = render(
      <ImageTrail images={images} className='h-64' overlayClassName='z-10'>
        <p>Move here</p>
      </ImageTrail>,
    );
    expect(screen.getByText('Move here')).toBeInTheDocument();
    expect(container.firstElementChild).toHaveClass('relative', 'h-64');
    expect(container.querySelector('.pointer-events-none')).toHaveClass('z-10');
    expect(trail(container)).toEqual([]);
  });

  it('drops the next image each time the pointer travels past the threshold, in order', () => {
    const { container } = render(<ImageTrail images={images} threshold={50} minDelay={0} duration={60_000} />);
    const area = container.firstElementChild as HTMLElement;
    fireEvent.pointerMove(area, { clientX: 10, clientY: 10 });
    fireEvent.pointerMove(area, { clientX: 30, clientY: 10 }); // 20px: under the threshold
    fireEvent.pointerMove(area, { clientX: 100, clientY: 10 });
    fireEvent.pointerMove(area, { clientX: 200, clientY: 10 });
    fireEvent.pointerMove(area, { clientX: 300, clientY: 10 });
    expect(trail(container)).toEqual(['/1.jpg', '/2.jpg', '/3.jpg', '/1.jpg']);
    expect(screen.getByRole('img', { name: 'Second' })).toHaveAttribute('draggable', 'false');
  });

  it('keeps at most maxItems and lets each image expire after duration', async () => {
    const { container } = render(<ImageTrail images={images} threshold={0} minDelay={0} maxItems={2} duration={400} />);
    const area = container.firstElementChild as HTMLElement;
    for (const x of [0, 10, 20]) fireEvent.pointerMove(area, { clientX: x, clientY: 0 });
    // the oldest image leaves through an exit animation
    await waitFor(() => expect(trail(container)).toEqual(['/2.jpg', '/3.jpg']));
    await waitFor(() => expect(trail(container)).toEqual([]));
  });

  it('restarts the distance check after the pointer leaves, and still calls the caller handlers', () => {
    const onPointerMove = vi.fn();
    const onPointerLeave = vi.fn();
    const { container } = render(
      <ImageTrail images={images} threshold={500} minDelay={0} duration={60_000} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave} />,
    );
    const area = container.firstElementChild as HTMLElement;
    fireEvent.pointerMove(area, { clientX: 0, clientY: 0 });
    fireEvent.pointerMove(area, { clientX: 10, clientY: 0 });
    expect(trail(container)).toHaveLength(1);
    fireEvent.pointerLeave(area);
    fireEvent.pointerMove(area, { clientX: 10, clientY: 0 });
    expect(trail(container)).toHaveLength(2);
    expect(onPointerMove).toHaveBeenCalledTimes(3);
    expect(onPointerLeave).toHaveBeenCalledTimes(1);
  });

  it('does nothing while disabled', () => {
    const { container } = render(<ImageTrail images={images} disabled threshold={0} minDelay={0} />);
    fireEvent.pointerMove(container.firstElementChild as HTMLElement, { clientX: 5, clientY: 5 });
    expect(trail(container)).toEqual([]);
  });
});
