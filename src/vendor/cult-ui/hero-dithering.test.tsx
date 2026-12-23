// SPDX-License-Identifier: AGPL-3.0-or-later
import { Dithering } from '@paper-design/shaders-react';
import { vi } from 'vitest';
import { describeHeroShader } from '../../../tests/hero-shader-spec';
import * as hero from './hero-dithering';

vi.mock('@paper-design/shaders-react', async () => import('../../../tests/paper-shaders-mock'));

describeHeroShader({
  title: 'Cult UI/HeroDithering',
  name: 'HeroDithering',
  slot: 'hero-dithering',
  mod: hero,
  shader: Dithering,
  ctaLabel: 'Check it out today ',
  desktopDefaults: { width: 1280, height: 720, colorFront: '#00b3ff', shape: 'swirl', type: '4x4', size: 2, speed: 1, scale: 0.6 },
  mobileDefaults: { colorFront: '#00b3ff', shape: 'swirl', type: '4x4', size: 2, speed: 0.85, scale: 0.52 },
});
