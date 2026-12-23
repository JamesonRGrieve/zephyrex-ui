// SPDX-License-Identifier: AGPL-3.0-or-later
import { LiquidMetal } from '@paper-design/shaders-react';
import { vi } from 'vitest';
import { describeHeroShader } from '../../../tests/hero-shader-spec';
import * as hero from './hero-liquid-metal';

vi.mock('@paper-design/shaders-react', async () => import('../../../tests/paper-shaders-mock'));

describeHeroShader({
  title: 'Cult UI/HeroLiquidMetal',
  name: 'HeroLiquidMetal',
  slot: 'hero-liquid-metal',
  mod: hero,
  shader: LiquidMetal,
  ctaLabel: 'Check it out today',
  desktopDefaults: { width: 1280, height: 720, image: '/cult-icon.svg', colorTint: '#2c5d72', repetition: 6, softness: 0.8, distortion: 0.4, speed: 1, scale: 0.6, fit: 'contain' },
  mobileDefaults: { image: '/cult-icon.svg', colorTint: '#2c5d72', repetition: 6, speed: 1, scale: 0.68, fit: 'contain' },
  rootOverrides: { image: '/logo.svg', speed: 2, scale: 0.3 },
});
