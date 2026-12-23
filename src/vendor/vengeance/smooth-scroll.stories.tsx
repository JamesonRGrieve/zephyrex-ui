// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI SmoothScroll (MIT), unmodified. Lenis takes over
// the page's own scroll, so open the story in its own tab (canvas) and scroll the window.
import type { Meta, StoryObj } from '@storybook/react';
import { SmoothScroll } from './smooth-scroll';

const meta: Meta<typeof SmoothScroll> = {
  title: 'Vengeance UI/SmoothScroll',
  component: SmoothScroll,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};
export default meta;

type Story = StoryObj<typeof SmoothScroll>;

export const LongPage: Story = {
  args: {
    children: (
      <div className='flex flex-col gap-6 p-8'>
        {Array.from({ length: 12 }, (_, i) => (
          <section key={i} className='flex h-64 items-center justify-center rounded-xl border text-2xl font-semibold'>
            Section {i + 1}
          </section>
        ))}
      </div>
    ),
  },
};
