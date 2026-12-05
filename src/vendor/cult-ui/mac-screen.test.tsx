// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MacScreen } from './mac-screen';

describe('Cult UI/MacScreen (vendored, unmodified)', () => {
  it('frames the default GIF inside the computer image', () => {
    render(<MacScreen />);
    expect(screen.getByAltText('Classic Macintosh Computer')).toHaveAttribute('src', '/component-frames/apple-computer-img.png');
    const content = screen.getByAltText('Screen content');
    expect(content.getAttribute('src')).toContain('giphy.gif');
    expect((content.parentElement as HTMLElement).style.top).toBe('22.27%');
  });

  it('shows a custom image and alt text', () => {
    render(<MacScreen gifUrl='/demo.gif' alt='Demo' />);
    expect(screen.getByAltText('Demo')).toHaveAttribute('src', '/demo.gif');
  });
});
