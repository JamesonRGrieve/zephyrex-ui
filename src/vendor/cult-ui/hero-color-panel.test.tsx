// SPDX-License-Identifier: AGPL-3.0-or-later
import { ColorPanels } from '@paper-design/shaders-react';
import { vi } from 'vitest';
import { describeHeroShader } from '../../../tests/hero-shader-spec';
import * as hero from './hero-color-panel';

vi.mock('@paper-design/shaders-react', async () => import('../../../tests/paper-shaders-mock'));

describeHeroShader({
  title: 'Cult UI/HeroColorPanels',
  name: 'HeroColorPanels',
  slot: 'hero-colorpanels',
  mod: hero,
  shader: ColorPanels,
  ctaLabel: 'Check it out today ',
  desktopDefaults: { width: 1280, height: 720, colors: ['#ed40b3', '#6ef7cc', '#adfa1e', '#b054de'], density: 5.03, edges: true, speed: 4, scale: 0.96, rotation: 180 },
  mobileDefaults: { colors: ['#ed40b3', '#6ef7cc', '#adfa1e', '#b054de'], density: 5.03, speed: 4, scale: 0.96, rotation: 180 },
});
