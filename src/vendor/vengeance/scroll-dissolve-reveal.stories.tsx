// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI ScrollDissolveReveal (MIT), unmodified. A WebGL
// shader dissolves the front image into the back one as the track scrolls; the story keeps
// the scroll inside its own container. Real rendering is checked here, not in happy-dom.
import type { Meta, StoryObj } from '@storybook/react';
import { useRef } from 'react';
import { ScrollDissolveReveal } from './scroll-dissolve-reveal';

const scene = (top: string, bottom: string, label: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs><rect width="1024" height="1024" fill="url(#g)"/><text x="512" y="560" font-size="120" text-anchor="middle" fill="white" font-family="sans-serif">${label}</text></svg>`,
  )}`;

function InScroller(props: { imageFront: string; imageBack: string }) {
  const scroller = useRef<HTMLDivElement>(null);
  return (
    <div ref={scroller} className='h-[600px] w-full overflow-y-auto rounded-xl border'>
      <ScrollDissolveReveal {...props} scrollContainerRef={scroller} className='h-[600px]' />
    </div>
  );
}

const meta: Meta<typeof InScroller> = {
  title: 'Vengeance UI/ScrollDissolveReveal',
  component: InScroller,
  tags: ['autodocs'],
  args: { imageFront: scene('#1e1b4b', '#7c3aed', 'Before'), imageBack: scene('#7c2d12', '#f97316', 'After') },
};
export default meta;

type Story = StoryObj<typeof InScroller>;

export const ScrollToReveal: Story = {};
