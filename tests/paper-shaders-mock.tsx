// SPDX-License-Identifier: AGPL-3.0-or-later
// Stand-in for @paper-design/shaders-react in behaviour tests. Its shaders draw through
// WebGL, which happy-dom lacks, so each one here is a mock that renders a plain div and
// records the props it was given. Real rendering is validated in Storybook.
import type { CSSProperties } from 'react';
import { vi } from 'vitest';

interface ShaderStubProps {
  style?: CSSProperties;
  [prop: string]: unknown;
}

function shaderStub(name: string) {
  return vi.fn((props: ShaderStubProps) => <div data-shader={name} style={props.style} />);
}

export const ColorPanels = shaderStub('ColorPanels');
export const Dithering = shaderStub('Dithering');
export const Heatmap = shaderStub('Heatmap');
export const LiquidMetal = shaderStub('LiquidMetal');
export const StaticRadialGradient = shaderStub('StaticRadialGradient');
