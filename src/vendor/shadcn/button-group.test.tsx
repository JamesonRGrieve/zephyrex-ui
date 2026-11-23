// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Button } from './button';
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from './button-group';

describe('shadcn/ButtonGroup (vendored, unmodified)', () => {
  it('groups its buttons under one labelled group', () => {
    render(
      <ButtonGroup aria-label='Formatting'>
        <Button>Bold</Button>
        <Button>Italic</Button>
      </ButtonGroup>,
    );
    const group = screen.getByRole('group', { name: 'Formatting' });
    expect(group).toHaveAttribute('data-slot', 'button-group');
    expect(screen.getAllByRole('button')).toHaveLength(2);
  });

  it('reflects the orientation', () => {
    render(<ButtonGroup orientation='vertical' aria-label='g' />);
    expect(screen.getByRole('group')).toHaveAttribute('data-orientation', 'vertical');
  });

  it('renders text and a separator slot', () => {
    const { container } = render(
      <ButtonGroup>
        <ButtonGroupSeparator />
        <ButtonGroupText>label</ButtonGroupText>
      </ButtonGroup>,
    );
    expect(container.querySelector('[data-slot="button-group-separator"]')).not.toBeNull();
    expect(screen.getByText('label')).toBeInTheDocument();
  });
});
