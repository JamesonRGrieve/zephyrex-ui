// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI ElasticStack (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { ElasticStack } from './elastic-stack';

const meta: Meta<typeof ElasticStack> = {
  title: 'Vengeance UI/ElasticStack',
  component: ElasticStack,
  tags: ['autodocs'],
  argTypes: {
    itemSize: { control: { type: 'range', min: 32, max: 120, step: 2 } },
    overlap: { control: { type: 'range', min: 0, max: 60, step: 2 } },
    pushForce: { control: { type: 'range', min: 0, max: 40, step: 1 } },
  },
  args: {
    items: ['Ada', 'Bo', 'Cy', 'Di', 'Ed', 'Fi'].map((name, id) => ({ id, name })),
    itemSize: 70,
    overlap: 30,
    pushForce: 15,
  },
};
export default meta;

type Story = StoryObj<typeof ElasticStack>;

export const Default: Story = {};

export const Tight: Story = { args: { itemSize: 48, overlap: 20, pushForce: 10 } };
