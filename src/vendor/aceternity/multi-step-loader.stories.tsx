// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI MultiStepLoader (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { MultiStepLoader } from './multi-step-loader';


const meta: Meta<typeof MultiStepLoader> = { title: 'Aceternity/MultiStepLoader', component: MultiStepLoader, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof MultiStepLoader>;

export const Default: Story = {
  render: () => <MultiStepLoader loading loadingStates={['Buying a condo', 'Travelling in a flight', 'Meeting Tyler Durden'].map((text) => ({ text }))} duration={1500} />,
};
