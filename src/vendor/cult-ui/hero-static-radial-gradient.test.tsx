// SPDX-License-Identifier: AGPL-3.0-or-later
import { StaticRadialGradient } from '@paper-design/shaders-react';
import { vi } from 'vitest';
import { describeHeroShader } from '../../../tests/hero-shader-spec';
import * as hero from './hero-static-radial-gradient';

vi.mock('@paper-design/shaders-react', async () => import('../../../tests/paper-shaders-mock'));

describeHeroShader({
  title: 'Cult UI/HeroStaticRadialGradient',
  name: 'HeroStaticRadialGradient',
  slot: 'hero-static-radial-gradient',
  mod: hero,
  shader: StaticRadialGradient,
  ctaLabel: 'Check it out today ',
  desktopDefaults: { width: 1280, height: 720, colors: ['#ed40b3', '#adfa1e', '#6ef7cc'], radius: 0.98, falloff: 0.9, mixing: 0.7, distortionFreq: 12, grainOverlay: 0.5 },
  mobileDefaults: { colors: ['#ed40b3', '#adfa1e', '#6ef7cc'], radius: 0.98, falloff: 0.9, mixing: 0.7, grainOverlay: 0.5 },
});
