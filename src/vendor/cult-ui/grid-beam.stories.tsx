// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI GridBeam (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { GridBeam, GridBeamCanvas, GridBeamContent, GridBeamDividers, useGridBeam } from './grid-beam';

const meta: Meta<typeof GridBeam> = {
  title: 'Cult UI/GridBeam',
  component: GridBeam,
  tags: ['autodocs'],
  args: { rows: 3, cols: 4, colorVariant: 'colorful', theme: 'dark', active: true, borderRadius: 24 },
  argTypes: {
    colorVariant: { control: 'inline-radio', options: ['colorful', 'mono', 'ocean', 'sunset'] },
    theme: { control: 'inline-radio', options: ['dark', 'light', 'auto'] },
  },
  render: (args) => (
    <GridBeam {...args} className='h-72 w-[560px] bg-zinc-950'>
      <div className='grid h-72 place-items-center text-lg font-semibold text-white'>Ship faster</div>
    </GridBeam>
  ),
};
export default meta;
type Story = StoryObj<typeof GridBeam>;

export const Colorful: Story = {};
export const Ocean: Story = { args: { colorVariant: 'ocean' } };
export const LightSunset: Story = { args: { colorVariant: 'sunset', theme: 'light' } };
export const Paused: Story = { args: { active: false } };

function Composed() {
  const { canvasRef, rows, cols } = useGridBeam({ rows: 2, cols: 6, colorVariant: 'mono' });
  return (
    <div className='relative h-48 w-[560px] overflow-hidden rounded-xl bg-zinc-900'>
      <GridBeamDividers rows={rows} cols={cols} dividerStroke='rgba(255,255,255,0.1)' />
      <GridBeamCanvas ref={canvasRef} />
      <GridBeamContent className='grid h-48 place-items-center text-white'>Composed from parts</GridBeamContent>
    </div>
  );
}

export const FromParts: Story = { render: () => <Composed /> };
