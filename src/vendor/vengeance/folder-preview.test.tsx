// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { FolderPreview, type FolderVariant } from './folder-preview';

const imageVariants: FolderVariant[] = ['devi', 'rudras', 'ardra', 'shakti', 'kubera', 'hari', 'ravi'];
const images = ['/a.png', '/b.png', '/c.png'];
const srcs = (root: HTMLElement) => [...root.querySelectorAll('img')].map((img) => img.getAttribute('src') ?? '').sort();

describe('Vengeance UI/FolderPreview (vendored, unmodified)', () => {
  it.each(imageVariants)('%s fans out every given image as a decorative preview', (variant) => {
    const { container } = render(<FolderPreview variant={variant} images={images} label='Team' />);
    expect(srcs(container)).toEqual(images);
    for (const img of container.querySelectorAll('img')) expect(img).toHaveAttribute('alt', '');
    expect(screen.getByRole('heading', { level: 3, name: 'Team' })).toBeInTheDocument();
  });

  it('falls back to upstream default avatars, which it does not ship', () => {
    const { container } = render(<FolderPreview />);
    expect(srcs(container)).toEqual([1, 2, 3, 4, 5].map((n) => `/folder-preview/user${n}.svg`));
    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
  });

  it.each(['durga', 'nandi'] as const)('%s lists the first six file names', (variant) => {
    const files = ['a.txt', 'b.gif', 'c.mp3', 'd', 'e', 'f', 'g'].map((name) => ({ name }));
    render(<FolderPreview variant={variant} files={files} />);
    for (const name of ['a.txt', 'b.gif', 'c.mp3', 'd', 'e', 'f']) expect(screen.getByText(name)).toBeInTheDocument();
    expect(screen.queryByText('g')).not.toBeInTheDocument();
  });

  it('defaults the file variants to a sample project listing', () => {
    render(<FolderPreview variant='durga' />);
    expect(screen.getByText('readme.md')).toBeInTheDocument();
    expect(screen.getByText('package.json')).toBeInTheDocument();
    expect(screen.queryByText('logo.svg')).not.toBeInTheDocument();
  });

  it('sizes the wrapper, forwards its ref and fires onClick', () => {
    const onClick = vi.fn();
    const ref = createRef<HTMLDivElement>();
    const { container, rerender } = render(<FolderPreview ref={ref} size='lg' className='extra' onClick={onClick} />);
    expect(ref.current).toBe(container.firstElementChild);
    expect(ref.current).toHaveClass('inline-flex', 'w-32', 'extra');
    fireEvent.mouseEnter(ref.current as HTMLElement);
    fireEvent.click(ref.current as HTMLElement);
    fireEvent.mouseLeave(ref.current as HTMLElement);
    expect(onClick).toHaveBeenCalledTimes(1);
    rerender(<FolderPreview ref={ref} size='sm' />);
    expect(ref.current).toHaveClass('w-16');
  });
});
