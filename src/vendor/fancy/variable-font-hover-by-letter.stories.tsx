// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy VariableFontHoverByLetter (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import VariableFontHoverByLetter from './variable-font-hover-by-letter';

const meta: Meta<typeof VariableFontHoverByLetter> = {
  title: 'Fancy/VariableFontHoverByLetter',
  component: VariableFontHoverByLetter,
  tags: ['autodocs'],
  argTypes: { staggerFrom: { control: 'radio', options: ['first','last','center'] }, fromFontVariationSettings: { control: 'text' }, toFontVariationSettings: { control: 'text' } },
  args: { label: 'Variable font', fromFontVariationSettings: "'wght' 400", toFontVariationSettings: "'wght' 900", staggerFrom: 'first' },
  decorators: [(Story) => <div className='text-4xl font-semibold text-foreground'><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof VariableFontHoverByLetter>;

export const Default: Story = {};
export const Small: Story = { args: { className: 'text-base' } };
