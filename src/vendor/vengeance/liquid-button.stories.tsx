// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI LiquidButton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from '@storybook/test';
import { LiquidButton } from './liquid-button';

const meta: Meta<typeof LiquidButton> = {
  title: 'Vengeance UI/LiquidButton',
  component: LiquidButton,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['default', 'dark', 'destructive', 'accent'] },
    size: { control: 'select', options: ['sm', 'default', 'lg'] },
    fillColor: { control: 'color' },
    textColor: { control: 'color' },
    activeTextColor: { control: 'color' },
    borderColor: { control: 'color' },
    noiseFrequency: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: { children: 'Get started', variant: 'default', size: 'default', onClick: fn() },
  decorators: [(Story) => <div className='p-12'>{Story()}</div>],
};
export default meta;

type Story = StoryObj<typeof LiquidButton>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Get started' }));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Variants: Story = {
  render: (args) => (
    <div className='flex flex-wrap items-center gap-4'>
      <LiquidButton {...args} variant='default'>
        Default
      </LiquidButton>
      <LiquidButton {...args} variant='accent'>
        Accent
      </LiquidButton>
      <LiquidButton {...args} variant='destructive'>
        Delete
      </LiquidButton>
      <div className='rounded-xl bg-zinc-950 p-4'>
        <LiquidButton {...args} variant='dark'>
          Dark
        </LiquidButton>
      </div>
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div className='flex items-center gap-4'>
      <LiquidButton {...args} size='sm'>
        Small
      </LiquidButton>
      <LiquidButton {...args} size='default'>
        Default
      </LiquidButton>
      <LiquidButton {...args} size='lg'>
        Large
      </LiquidButton>
    </div>
  ),
};

export const CustomColours: Story = {
  args: { fillColor: '#10b981', textColor: '#10b981', borderColor: '#10b981', activeTextColor: '#ffffff' },
};

export const Disabled: Story = { args: { disabled: true } };
