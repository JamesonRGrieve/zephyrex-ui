// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored shadcn/ui RadioGroup (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from 'storybook/test';
import { Label } from './label';
import { RadioGroup, RadioGroupItem } from './radio-group';

const meta: Meta<typeof RadioGroup> = { title: 'shadcn/RadioGroup', component: RadioGroup, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof RadioGroup>;

export const Default: Story = {
  render: () => (
    <RadioGroup defaultValue='comfortable' aria-label='Density'>
      {['default', 'comfortable', 'compact'].map((v) => (
        <div key={v} className='flex items-center gap-2'>
          <RadioGroupItem value={v} id={v} />
          <Label htmlFor={v}>{v}</Label>
        </div>
      ))}
    </RadioGroup>
  ),
  play: async ({ canvasElement }) => {
    const compact = within(canvasElement).getByRole('radio', { name: 'compact' });
    await userEvent.click(compact);
    await expect(compact).toBeChecked();
  },
};
