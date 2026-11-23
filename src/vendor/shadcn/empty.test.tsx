// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from './empty';

describe('shadcn/Empty (vendored, unmodified)', () => {
  it('lays out media, title, description and actions in their slots', () => {
    const { container } = render(
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant='icon'>i</EmptyMedia>
          <EmptyTitle>Nothing here</EmptyTitle>
          <EmptyDescription>Add something.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <button type='button'>Add</button>
        </EmptyContent>
      </Empty>,
    );
    for (const slot of ['empty', 'empty-header', 'empty-title', 'empty-description', 'empty-content']) {
      expect(container.querySelector(`[data-slot="${slot}"]`)).not.toBeNull();
    }
    expect(screen.getByText('Nothing here')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Add' })).toBeInTheDocument();
  });
});
