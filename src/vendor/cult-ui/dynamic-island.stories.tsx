// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI DynamicIsland (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import {
  DynamicContainer,
  DynamicDescription,
  DynamicIsland,
  DynamicIslandProvider,
  DynamicTitle,
  SIZE_PRESETS,
  type SizePresets,
  useDynamicIslandSize,
} from './dynamic-island';

function Controls() {
  const { state, setSize } = useDynamicIslandSize();
  const sizes: SizePresets[] = [SIZE_PRESETS.DEFAULT, SIZE_PRESETS.COMPACT, SIZE_PRESETS.LARGE, SIZE_PRESETS.TALL];
  return (
    <div className='flex flex-col items-center gap-4'>
      <DynamicIsland id='island'>
        <DynamicContainer className='flex h-full w-full items-center justify-center'>
          <div className='text-center text-white'>
            <DynamicTitle className='text-sm font-semibold'>{state.size}</DynamicTitle>
            <DynamicDescription className='text-xs text-white/70'>Now playing</DynamicDescription>
          </div>
        </DynamicContainer>
      </DynamicIsland>
      <div className='flex gap-2'>
        {sizes.map((size) => (
          <button key={size} type='button' className='rounded border px-2 py-1 text-xs' onClick={() => setSize(size)}>
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}

const meta: Meta<typeof DynamicIslandProvider> = {
  title: 'Cult UI/DynamicIsland',
  component: DynamicIslandProvider,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof DynamicIslandProvider>;

export const Resizable: Story = {
  render: () => (
    <DynamicIslandProvider initialSize={SIZE_PRESETS.DEFAULT}>
      <Controls />
    </DynamicIslandProvider>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'tall' }));
    await expect(await canvas.findByRole('heading', { name: 'tall' })).toBeInTheDocument();
  },
};

export const Scheduled: Story = {
  render: () => (
    <DynamicIslandProvider
      initialSize={SIZE_PRESETS.EMPTY}
      initialAnimation={[
        { size: SIZE_PRESETS.DEFAULT, delay: 400 },
        { size: SIZE_PRESETS.LONG, delay: 1200 },
        { size: SIZE_PRESETS.DEFAULT, delay: 1200 },
      ]}
    >
      <Controls />
    </DynamicIslandProvider>
  ),
};
