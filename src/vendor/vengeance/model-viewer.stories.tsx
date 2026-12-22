// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI ModelViewer (MIT), unmodified. Renders with three.js.
// Upstream's default model (/models/sample.glb) ships with the Vengeance site, not with the
// component, so the story loads the Khronos glTF sample "Avocado" (CC0) instead.
// Focus the viewer and use the arrow keys to rotate, or drag with the pointer.
import type { Meta, StoryObj } from '@storybook/react';
import { ModelViewer } from './model-viewer';

const AVOCADO = 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/Avocado/glTF-Binary/Avocado.glb';

const meta: Meta<typeof ModelViewer> = {
  title: 'Vengeance UI/ModelViewer',
  component: ModelViewer,
  tags: ['autodocs'],
  argTypes: { modelUrl: { control: 'text' } },
  args: { modelUrl: AVOCADO, className: 'bg-zinc-900' },
};
export default meta;

type Story = StoryObj<typeof ModelViewer>;

export const Default: Story = {};
