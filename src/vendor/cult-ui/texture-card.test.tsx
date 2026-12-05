// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import DefaultCard, {
  TextureCard,
  TextureCardContent,
  TextureCardDescription,
  TextureCardFooter,
  TextureCardHeader,
  TextureCardStyled,
  TextureCardTitle,
  TextureSeparator,
} from './texture-card';

describe('Cult UI/TextureCard (vendored, unmodified)', () => {
  it('nests content inside its bordered layers and forwards the ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <TextureCard ref={ref} className='w-80' data-testid='card'>
        <TextureCardHeader>
          <TextureCardTitle>Title</TextureCardTitle>
          <TextureCardDescription>Desc</TextureCardDescription>
        </TextureCardHeader>
        <TextureSeparator />
        <TextureCardContent>Content</TextureCardContent>
        <TextureCardFooter>Footer</TextureCardFooter>
      </TextureCard>,
    );
    const card = screen.getByTestId('card');
    expect(ref.current).toBe(card);
    expect(card).toHaveClass('w-80', 'rounded-[calc(var(--radius))]');
    expect(screen.getByRole('heading', { name: 'Title' })).toHaveClass('font-semibold');
    expect(screen.getByText('Desc').tagName).toBe('P');
    expect(screen.getByText('Content')).toHaveClass('px-6', 'py-4');
    expect(screen.getByText('Footer')).toHaveClass('justify-between');
    expect(card.querySelectorAll('div.border').length).toBeGreaterThanOrEqual(5);
  });

  it('offers a fixed-radius styled variant and a default export', () => {
    expect(DefaultCard).toBe(TextureCard);
    render(<TextureCardStyled data-testid='styled'>Inner</TextureCardStyled>);
    expect(screen.getByTestId('styled')).toHaveClass('rounded-[24px]');
    expect(screen.getByText('Inner')).toHaveClass('rounded-[20px]');
  });
});
