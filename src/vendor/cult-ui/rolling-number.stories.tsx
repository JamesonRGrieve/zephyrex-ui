// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI RollingNumber (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { RollingNumber } from './rolling-number';

const meta: Meta<typeof RollingNumber> = {
  title: 'Cult UI/RollingNumber',
  component: RollingNumber,
  tags: ['autodocs'],
  args: { value: 1234 },
};
export default meta;
type Story = StoryObj<typeof RollingNumber>;

export const Default: Story = {};
export const Currency: Story = {
  args: { value: 1999.5, precision: 2, format: (n: number) => `$${n.toFixed(2)}` },
};

function Counter() {
  const [value, setValue] = useState(0);
  return (
    <div className='flex items-center gap-4 text-3xl'>
      <RollingNumber value={value} />
      <button type='button' className='rounded border px-3 text-base' onClick={() => setValue((v) => v + 250)}>
        Add 250
      </button>
    </div>
  );
}
export const Interactive: Story = { render: () => <Counter /> };
