// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HaloField, HaloFieldDescription, HaloFieldError, HaloFieldLabel, HaloFieldTitle } from './halo-field';

describe('Cult UI/HaloField (vendored, unmodified)', () => {
  it('lays out a labelled control with its description', () => {
    render(
      <HaloField className='extra'>
        <HaloFieldLabel htmlFor='f'>Email</HaloFieldLabel>
        <input id='f' />
        <HaloFieldDescription>Help text</HaloFieldDescription>
      </HaloField>,
    );
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByText('Help text')).toBeInTheDocument();
    const root = screen.getByRole('group');
    expect(root).toHaveAttribute('data-slot', 'halo-field');
    expect(root).toHaveClass('group/halo-field', 'extra');
  });

  it('shows an error and a title', () => {
    render(
      <HaloField>
        <HaloFieldTitle>Title</HaloFieldTitle>
        <HaloFieldError>Broken</HaloFieldError>
      </HaloField>,
    );
    expect(screen.getByText('Title')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent('Broken');
  });
});
