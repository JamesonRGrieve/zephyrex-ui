// SPDX-License-Identifier: AGPL-3.0-or-later
import { Heatmap } from '@paper-design/shaders-react';
import { vi } from 'vitest';
import { describeHeroShader } from '../../../tests/hero-shader-spec';
import * as hero from './hero-heatmap';

vi.mock('@paper-design/shaders-react', async () => import('../../../tests/paper-shaders-mock'));

describeHeroShader({
  title: 'Cult UI/HeroHeatmap',
  name: 'HeroHeatmap',
  slot: 'hero-heatmap',
  mod: hero,
  shader: Heatmap,
  ctaLabel: 'Check it out today',
  desktopDefaults: { width: 1280, height: 720, image: '/cult-icon.svg', contour: 0.5, innerGlow: 0.5, outerGlow: 0.5, speed: 1, scale: 0.55 },
  mobileDefaults: { image: '/cult-icon.svg', contour: 0.5, innerGlow: 0.4, outerGlow: 0.35, speed: 0.85, scale: 0.68 },
  rootOverrides: { image: '/logo.svg', speed: 2, scale: 0.3 },
});
