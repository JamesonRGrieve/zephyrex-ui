// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI StickyScrollReveal (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { StickyScroll } from './sticky-scroll-reveal';


const meta: Meta<typeof StickyScroll> = { title: 'Aceternity/StickyScrollReveal', component: StickyScroll, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof StickyScroll>;

export const Default: Story = {
  render: () => <StickyScroll content={[{ title: 'Collaborative editing', description: 'Work together in real time.', content: <div className='flex size-full items-center justify-center bg-primary text-primary-foreground'>Editing</div> }, { title: 'Version control', description: 'Never lose a change.' }]} />,
};
