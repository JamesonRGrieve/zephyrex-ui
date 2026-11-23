// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { restoreStubs, stubAnimationFrame, stubIntersectionObserver } from '../../../tests/vendor-stubs';
import { EncryptedText } from './encrypted-text';

describe('Aceternity/EncryptedText (vendored, unmodified)', () => {
  beforeEach(() => {
    stubIntersectionObserver();
    stubAnimationFrame();
  });
  afterEach(() => {
    restoreStubs();
  });

  it('starts scrambled and settles on the original text', async () => {
    const { container } = render(<EncryptedText text='hello' revealDelayMs={5} flipDelayMs={5} />);
    expect(container.textContent).toHaveLength(5);
    await waitFor(() => expect(container.textContent).toBe('hello'), { timeout: 3000 });
  });
});
