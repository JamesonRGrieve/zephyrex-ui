// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CollabToolbar, CollabToolbarDivider, CollabToolbarIcon, icons } from './collab-toolbar';

describe('Cult UI/CollabToolbar (vendored, unmodified)', () => {
  it('renders icon groups and avatars with dividers between groups', () => {
    const { container } = render(
      <CollabToolbar groups={[['chat', 'inbox'], 'avatars', ['menu']]} avatars={[{ name: 'Ada' }, { name: 'Bo', imageUrl: '/bo.png' }]} />,
    );
    expect(screen.getByRole('button', { name: 'chat' })).toHaveAttribute('type', 'button');
    expect(screen.getByRole('button', { name: 'inbox' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'menu' })).toBeInTheDocument();
    expect(container.querySelectorAll('[data-slot="collab-toolbar-divider"]')).toHaveLength(2);
    expect(screen.getByRole('img', { name: 'Ada' }).style.backgroundImage).toContain('pravatar.cc/80?u=Ada');
    const bo = screen.getByRole('img', { name: 'Bo' });
    expect(bo.style.backgroundImage).toContain('/bo.png');
    expect((bo.parentElement as HTMLElement).style.marginLeft).toBe('-4px');
  });

  it('has an svg for every icon key and renders single parts', () => {
    expect(Object.keys(icons)).toHaveLength(10);
    const { container } = render(
      <>
        <CollabToolbarIcon icon='upload' />
        <CollabToolbarDivider />
      </>,
    );
    expect(screen.getByRole('button', { name: 'upload' }).querySelector('svg')).not.toBeNull();
    expect(container.querySelector('[data-slot="collab-toolbar-divider"]')).toHaveClass('w-px');
  });

  it('draws no divider for a single group and no avatars when none are given', () => {
    const { container } = render(<CollabToolbar groups={['avatars']} />);
    expect(container.querySelector('[data-slot="collab-toolbar-divider"]')).toBeNull();
    expect(screen.queryByRole('img')).toBeNull();
  });
});
