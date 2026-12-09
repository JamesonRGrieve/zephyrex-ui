// SPDX-License-Identifier: AGPL-3.0-or-later
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { describeShapeSet, titlesOf } from '../../../tests/svg-shapes-spec';
import { restoreStubs, stubIntersectionObserver } from '../../../tests/vendor-stubs';
import * as animated from './svg-shapes-animated';
import * as still from './svg-shapes';

describeShapeSet('Cult UI/SvgShapesAnimated', animated, 39);

describe('Cult UI/SvgShapesAnimated alongside the static set', () => {
  beforeEach(stubIntersectionObserver);
  afterEach(restoreStubs);

  it('draws the same shape, under the same title, as each static counterpart', () => {
    const animatedTitles = titlesOf(animated);
    const shared = Object.entries(titlesOf(still)).filter(([name]) => name in animatedTitles);
    expect(shared).toHaveLength(20);
    for (const [name, title] of shared) {
      expect(animatedTitles[name]).toBe(title);
    }
  });
});
