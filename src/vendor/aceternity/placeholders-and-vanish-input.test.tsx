// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { restoreStubs, stubCanvas } from '../../../tests/vendor-stubs';
import { PlaceholdersAndVanishInput } from './placeholders-and-vanish-input';

beforeAll(() => {
  stubCanvas();
});
afterAll(() => {
  restoreStubs();
});

describe('Aceternity/PlaceholdersAndVanishInput (vendored, unmodified)', () => {
  // The vanish effect walks a canvas pixel by pixel, which outruns 5 s on a shared runner lane.
  it('shows the first placeholder and reports typing and submit', { timeout: 30_000 }, async () => {
    const onChange = vi.fn();
    const onSubmit = vi.fn((e: React.SyntheticEvent) => e.preventDefault());
    render(<PlaceholdersAndVanishInput placeholders={['Ask anything']} onChange={onChange} onSubmit={onSubmit} />);
    expect(screen.getByText('Ask anything')).toBeInTheDocument();
    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'hi');
    expect(onChange).toHaveBeenCalled();
    await userEvent.type(input, '{Enter}');
    expect(onSubmit).toHaveBeenCalled();
  });
});
