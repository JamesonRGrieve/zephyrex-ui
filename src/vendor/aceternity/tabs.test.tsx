// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Tabs } from './tabs';


describe('Aceternity/Tabs (vendored, unmodified)', () => {
  it('switches the active tab on click', async () => {
    render(<Tabs tabs={[{ title: 'One', value: 'one', content: <p>first panel</p> }, { title: 'Two', value: 'two', content: <p>second panel</p> }]} />);
    await userEvent.click(screen.getByRole('button', { name: 'Two' }));
    expect(screen.getAllByText('second panel').length).toBeGreaterThanOrEqual(1);
  });
});
