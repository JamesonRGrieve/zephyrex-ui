// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy VariableFontHoverByRandomLetter (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import VariableFontHoverByRandomLetter from './variable-font-hover-by-random-letter';

const meta: Meta<typeof VariableFontHoverByRandomLetter> = {
  title: 'Fancy/VariableFontHoverByRandomLetter',
  component: VariableFontHoverByRandomLetter,
  tags: ['autodocs'],
  argTypes: { fromFontVariationSettings: { control: 'text' }, toFontVariationSettings: { control: 'text' } },
  args: { label: 'Random weight', fromFontVariationSettings: "'wght' 400", toFontVariationSettings: "'wght' 900" },
  decorators: [(Story) => <div className='text-4xl font-semibold text-foreground'><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof VariableFontHoverByRandomLetter>;

export const Default: Story = {};
export const Small: Story = { args: { className: 'text-base' } };
