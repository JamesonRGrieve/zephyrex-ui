// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { getIconForLanguageExtension, Icons } from './file-icons';

describe('Cult UI/FileIcons (vendored, unmodified)', () => {
  it('renders every icon as an svg that takes props', () => {
    for (const [name, Icon] of Object.entries(Icons)) {
      const { container, unmount } = render(<Icon className={`icon-${name}`} />);
      const svg = container.querySelector('svg');
      expect(svg, name).not.toBeNull();
      expect(svg, name).toHaveClass(`icon-${name}`);
      unmount();
    }
  });

  it('maps language extensions to icons, with a generic file fallback', () => {
    const icon = (ext: string) => render(<>{getIconForLanguageExtension(ext)}</>).container.querySelector('svg') as SVGElement;
    expect(icon('css')).toHaveClass('fill-foreground');
    for (const ext of ['js', 'jsx', 'ts', 'tsx', 'typescript']) {
      expect(icon(ext).querySelector('path')?.getAttribute('d')).toMatch(/^M1\.125 0C/);
    }
    expect(icon('json')).not.toHaveClass('fill-foreground');
    expect(icon('md')).toHaveClass('lucide-file');
  });
});
