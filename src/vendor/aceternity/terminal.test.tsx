// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { restoreStubs, stubIntersectionObserver } from '../../../tests/vendor-stubs';
import { Terminal } from './terminal';

beforeEach(() => {
  stubIntersectionObserver();
});
afterEach(() => {
  restoreStubs();
});

describe('Aceternity/Terminal (vendored, unmodified)', () => {
  it('shows the user in the title bar before typing starts', () => {
    render(<Terminal commands={['ls']} username='zx' enableSound={false} />);
    expect(screen.getByText('zx — bash')).toBeInTheDocument();
  });

  it('types each command, prints its output, then moves to the next', async () => {
    const { container } = render(
      <Terminal
        commands={['ls', 'pwd']}
        outputs={{ 0: ['file.txt'], 1: ['/home'] }}
        enableSound={false}
        typingSpeed={1}
        initialDelay={0}
        delayBetweenCommands={10}
      />,
    );
    await waitFor(() => expect(screen.getByText('file.txt')).toBeInTheDocument(), { timeout: 3000 });
    await waitFor(() => expect(screen.getByText('/home')).toBeInTheDocument(), { timeout: 3000 });
    expect(container.textContent).toContain('ls');
    expect(container.textContent).toContain('pwd');
  });
});
