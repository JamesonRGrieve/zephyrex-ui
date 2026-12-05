// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI SpeechBubble (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { SpeechBubble, SpeechBubbleBody, SpeechBubbleRoot, SpeechBubbleTail, SpeechBubbleText } from './speech-bubble';

const meta: Meta<typeof SpeechBubble> = {
  title: 'Cult UI/SpeechBubble',
  component: SpeechBubble,
  tags: ['autodocs'],
  args: { children: 'Ship it on Friday?' },
};
export default meta;
type Story = StoryObj<typeof SpeechBubble>;

export const Default: Story = {};
export const NoCursor: Story = { args: { showCursor: false } };
export const Composed: Story = {
  render: () => (
    <SpeechBubbleRoot>
      <SpeechBubbleBody className='bg-indigo-600'>
        <SpeechBubbleTail className='[&_path]:fill-indigo-600' />
        <SpeechBubbleText>Custom colours</SpeechBubbleText>
      </SpeechBubbleBody>
    </SpeechBubbleRoot>
  ),
};
