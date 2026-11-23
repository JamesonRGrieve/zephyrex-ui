// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BentoCard, BentoGrid } from './bento-grid';

const Icon = ({ className }: { className?: string }) => <svg data-testid='icon' className={className} />;

const cardProps = {
  name: 'Save your files',
  description: 'We automatically save your files.',
  href: '#files',
  cta: 'Learn more',
  className: 'col-span-1',
  Icon,
  background: <div data-testid='bg' />,
};

describe('Magic UI/BentoGrid (vendored, unmodified)', () => {
  it('lays out children in a grid and merges className', () => {
    const { container } = render(
      <BentoGrid className='grid-x'>
        <div>child</div>
      </BentoGrid>,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass('grid');
    expect(root).toHaveClass('grid-x');
    expect(screen.getByText('child')).toBeInTheDocument();
  });

  it('renders the card name, description, icon and background', () => {
    render(<BentoCard {...cardProps} />);
    expect(screen.getByRole('heading', { name: 'Save your files' })).toBeInTheDocument();
    expect(screen.getByText('We automatically save your files.')).toBeInTheDocument();
    expect(screen.getByTestId('icon')).toBeInTheDocument();
    expect(screen.getByTestId('bg')).toBeInTheDocument();
  });

  it('renders the CTA as links pointing at href', () => {
    render(<BentoCard {...cardProps} />);
    const links = screen.getAllByRole('link', { name: /Learn more/ });
    expect(links.length).toBeGreaterThanOrEqual(1);
    for (const link of links) {
      expect(link).toHaveAttribute('href', '#files');
    }
  });

  it('merges the required className onto the card root', () => {
    const { container } = render(<BentoCard {...cardProps} className='card-x' />);
    expect(container.firstElementChild).toHaveClass('card-x');
    expect(container.firstElementChild).toHaveClass('group');
  });
});
