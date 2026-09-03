// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ImageComparison, ImageComparisonImage, ImageComparisonSlider } from './image-comparison';

function Basic() {
  return (
    <ImageComparison className='h-40 w-64'>
      <ImageComparisonImage src='/before.png' alt='Before' position='left' />
      <ImageComparisonImage src='/after.png' alt='After' position='right' />
      <ImageComparisonSlider className='w-1 bg-primary' />
    </ImageComparison>
  );
}

describe('Motion Primitives/ImageComparison (vendored, unmodified)', () => {
  it('renders both comparison images with their sources', () => {
    render(<Basic />);
    expect(screen.getByAltText('Before')).toHaveAttribute('src', '/before.png');
    expect(screen.getByAltText('After')).toHaveAttribute('src', '/after.png');
  });

  it('renders exactly two overlaid images', () => {
    const { container } = render(<Basic />);
    expect(container.querySelectorAll('img')).toHaveLength(2);
  });

  it('renders a resize slider handle', () => {
    const { container } = render(<Basic />);
    const slider = container.querySelector('.cursor-ew-resize') as HTMLElement;
    expect(slider).toBeTruthy();
    expect(slider).toHaveClass('bg-primary');
  });
});
