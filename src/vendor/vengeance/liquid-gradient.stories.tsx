// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI Liquid gradient (MIT), unmodified. It is the
// animated fill behind GithubButton; shown here clipped to a pill.
import type { Meta, StoryObj } from '@storybook/react';
import { type Colors, Liquid } from './liquid-gradient';

const blues: Colors = {
  color1: '#FFFFFF',
  color2: '#1E10C5',
  color3: '#9089E2',
  color4: '#FCFCFE',
  color5: '#F9F9FD',
  color6: '#B2B8E7',
  color7: '#0E2DCB',
  color8: '#0017E9',
  color9: '#4743EF',
  color10: '#7D7BF4',
  color11: '#0B06FC',
  color12: '#C5C1EA',
  color13: '#1403DE',
  color14: '#B6BAF6',
  color15: '#C1BEEB',
  color16: '#290ECB',
  color17: '#3F4CC0',
};

const embers: Colors = Object.fromEntries(
  Object.entries(blues).map(([key], i) => [key, ['#FFFFFF', '#FF5A1F', '#FFB347', '#C2185B'][i % 4] as string]),
) as Colors;

const meta: Meta<typeof Liquid> = {
  title: 'Vengeance UI/Liquid',
  component: Liquid,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className='relative h-24 w-80 overflow-hidden rounded-full bg-black'>
        <Story />
      </div>
    ),
  ],
  args: { isHovered: false, colors: blues },
};
export default meta;

type Story = StoryObj<typeof Liquid>;

export const Resting: Story = {};

export const Hovered: Story = { args: { isHovered: true } };

export const Embers: Story = { args: { colors: embers } };
