// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Field, FieldError, FieldLabel, FieldLegend, FieldSet } from './field';
import { Input } from './input';

describe('shadcn/Field (vendored, unmodified)', () => {
  it('associates its label with the control', () => {
    render(
      <Field>
        <FieldLabel htmlFor='n'>Name</FieldLabel>
        <Input id='n' />
      </Field>,
    );
    expect(screen.getByRole('textbox', { name: 'Name' })).toBeInTheDocument();
    expect(screen.getByRole('group')).toHaveAttribute('data-slot', 'field');
  });

  it('announces errors as an alert', () => {
    render(<FieldError errors={[{ message: 'Required' }]} />);
    expect(screen.getByRole('alert')).toHaveTextContent('Required');
  });

  it('renders nothing without errors or children', () => {
    const { container } = render(<FieldError />);
    expect(container.firstChild).toBeNull();
  });

  it('lists several errors', () => {
    render(<FieldError errors={[{ message: 'Too short' }, { message: 'Needs a digit' }]} />);
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual(['Too short', 'Needs a digit']);
  });

  it('groups fields in a fieldset with a legend', () => {
    render(
      <FieldSet>
        <FieldLegend>Profile</FieldLegend>
      </FieldSet>,
    );
    expect(screen.getByRole('group', { name: 'Profile' })).toBeInTheDocument();
  });
});
