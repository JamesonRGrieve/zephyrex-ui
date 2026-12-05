// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI ColorPicker (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { useState } from 'react';
import { ColorPicker } from './color-picker';

function Controlled({ initial }: { initial: string }) {
  const [, setValue] = useState(initial);
  return <ColorPicker color={initial} onChange={setValue} />;
}

const meta: Meta<typeof ColorPicker> = {
  title: 'Cult UI/ColorPicker',
  component: ColorPicker,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof ColorPicker>;

export const Hex: Story = {
  render: () => <Controlled initial='#007AFF' />,
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: /#007AFF/ }));
    await expect(await within(canvasElement.ownerDocument.body).findByPlaceholderText('#RRGGBB or hsl(h, s%, l%)')).toBeInTheDocument();
  },
};
export const Hsl: Story = { render: () => <Controlled initial='hsl(280, 70%, 55%)' /> };
