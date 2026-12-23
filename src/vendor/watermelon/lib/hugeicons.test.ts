// SPDX-License-Identifier: AGPL-3.0-or-later
import * as free from '@hugeicons/core-free-icons';
import { describe, expect, it } from 'vitest';
import * as icons from './hugeicons';

describe('Watermelon UI/lib/hugeicons (vendored, unmodified)', () => {
  it('re-exports Hugeicons free icon definitions', () => {
    const entries = Object.entries(icons);
    expect(entries.length).toBeGreaterThan(70);
    for (const [, icon] of entries) {
      // each free icon is an array of [tag, attributes] SVG nodes
      expect(Array.isArray(icon)).toBe(true);
      expect((icon as unknown[]).length).toBeGreaterThan(0);
    }
  });

  it('keeps the short aliases pointing at the same icons', () => {
    expect(icons.FileIcon).toBe(free.File01Icon);
    expect(icons.ArrowDownIcon).toBe(free.ArrowDown01Icon);
    expect(icons.DownloadIcon).toBe(free.Download01Icon);
    expect(icons.Folder01Icon).toBe(free.Folder01Icon);
  });
});
