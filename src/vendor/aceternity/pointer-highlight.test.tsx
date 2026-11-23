// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';
import { PointerHighlight } from './pointer-highlight';

describe('Aceternity/PointerHighlight (vendored, unmodified)', () => {
  it('wraps its text with the highlight frame', () => {
    render(<PointerHighlight containerClassName='ph-x'>collaborate</PointerHighlight>);
    expect(screen.getByText('collaborate')).toBeInTheDocument();
    expect(document.querySelector('.ph-x')).not.toBeNull();
  });
});
