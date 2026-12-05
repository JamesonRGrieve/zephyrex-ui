// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TextureOverlay } from './texture-overlay';

describe('Cult UI/TextureOverlay (vendored, unmodified)', () => {
  it('overlays the chosen pattern at full opacity by default', () => {
    const { container } = render(<TextureOverlay texture='dots' />);
    const overlay = container.firstElementChild as HTMLElement;
    expect(overlay).toHaveClass('pointer-events-none', 'absolute', 'inset-0', 'bg-[length:8px_8px]');
    expect(overlay.style.opacity).toBe('1');
  });

  it('takes an explicit opacity and class', () => {
    const { container } = render(<TextureOverlay texture='grid' opacity={0.3} className='rounded' />);
    const overlay = container.firstElementChild as HTMLElement;
    expect(overlay.style.opacity).toBe('0.3');
    expect(overlay).toHaveClass('rounded', 'bg-[length:12px_12px]');
  });

  it('renders nothing for none', () => {
    const { container } = render(<TextureOverlay texture='none' />);
    expect(container).toBeEmptyDOMElement();
  });
});
