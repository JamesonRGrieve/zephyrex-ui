// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Google Gemini Effect (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { useMotionValue } from 'motion/react';
import { GoogleGeminiEffect } from './google-gemini-effect';

const meta: Meta<typeof GoogleGeminiEffect> = { title: 'Aceternity/GoogleGeminiEffect', component: GoogleGeminiEffect, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof GoogleGeminiEffect>;

function Drawn({ progress }: { progress: number }) {
  const a = useMotionValue(progress);
  const b = useMotionValue(progress * 0.9);
  const c = useMotionValue(progress * 0.8);
  const d = useMotionValue(progress * 0.7);
  const e = useMotionValue(progress * 0.6);
  return (
    <div className='relative h-[600px] overflow-clip bg-black pt-20'>
      <GoogleGeminiEffect pathLengths={[a, b, c, d, e]} />
    </div>
  );
}

export const HalfDrawn: Story = { render: () => <Drawn progress={0.5} /> };
export const FullyDrawn: Story = { render: () => <Drawn progress={1} /> };
