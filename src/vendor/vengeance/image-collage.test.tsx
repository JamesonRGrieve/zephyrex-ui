// SPDX-License-Identifier: AGPL-3.0-or-later
import { createRef } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ImageCollage } from './image-collage';

const images = [
  { src: '/a.jpg', x: -40, y: 10, rotate: -8, alt: 'Harbour' },
  { src: '/b.jpg', x: 0, y: -12, rotate: 4 },
  { src: '/c.jpg', x: 40, y: 6, rotate: 10 },
];

const frames = () => screen.getAllByRole('img').map((img) => img.parentElement as HTMLElement);

describe('Vengeance UI/ImageCollage (vendored, unmodified)', () => {
  it('renders the prompt and one framed image each, with fallback alt text', () => {
    render(<ImageCollage images={images} imageClassName='rounded-lg' containerClassName='gap-2' />);
    expect(screen.getByText('Click anywhere to toggle the layout')).toBeInTheDocument();
    expect(screen.getAllByRole('img').map((img) => img.getAttribute('alt'))).toEqual([
      'Harbour',
      'Collage image 1',
      'Collage image 2',
    ]);
    expect(frames()[0]).toHaveClass('rounded-lg', 'shadow-lg');
    expect(frames()[0]?.parentElement).toHaveClass('gap-2');
  });

  it('toggles between the scattered and the organised layout on click', () => {
    const { container } = render(<ImageCollage images={images} />);
    const root = container.firstElementChild as HTMLElement;
    fireEvent.click(root);
    // organised: the scattered shadows go
    expect(frames().every((f) => !f.classList.contains('shadow-lg'))).toBe(true);
    fireEvent.click(screen.getByRole('img', { name: 'Harbour' }));
    expect(frames().every((f) => f.classList.contains('shadow-lg'))).toBe(true);
  });

  it('forwards the ref and native props, and still runs a caller onClick', () => {
    const ref = createRef<HTMLDivElement>();
    const onClick = vi.fn();
    render(<ImageCollage ref={ref} images={images} className='bg-muted' aria-label='Gallery' onClick={onClick} />);
    expect(ref.current).toBe(screen.getByLabelText('Gallery'));
    expect(ref.current).toHaveClass('bg-muted');
    fireEvent.click(ref.current as HTMLElement);
    // props spread after the toggle handler, so a caller onClick replaces it
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(frames()[0]).toHaveClass('shadow-lg');
  });
});
