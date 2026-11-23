// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LinkPreview } from './link-preview';

describe('Aceternity/LinkPreview (vendored, unmodified)', () => {
  it('links to its url', () => {
    render(<LinkPreview url='https://example.com'>Example</LinkPreview>);
    expect(screen.getByRole('link', { name: 'Example' })).toHaveAttribute('href', 'https://example.com');
  });

  it('uses the static image when isStatic is set', () => {
    const { container } = render(
      <LinkPreview url='https://example.com' isStatic imageSrc='/shot.png'>
        Example
      </LinkPreview>,
    );
    expect(container.innerHTML).toContain('/shot.png');
  });
});
