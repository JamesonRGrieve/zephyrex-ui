// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI ThreeDMarquee (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { ThreeDMarquee } from './3d-marquee';
import { SAMPLE_IMAGES } from './samples.fixture';

const meta: Meta<typeof ThreeDMarquee> = { title: 'Aceternity/ThreeDMarquee', component: ThreeDMarquee, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof ThreeDMarquee>;

export const Default: Story = {
  render: () => <ThreeDMarquee images={SAMPLE_IMAGES.concat(SAMPLE_IMAGES).concat(SAMPLE_IMAGES).concat(SAMPLE_IMAGES)} />,
};
