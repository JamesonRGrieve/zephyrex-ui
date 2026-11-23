// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CodeBlock } from './code-block';

describe('Aceternity/CodeBlock (vendored, unmodified)', () => {
  it('shows the filename and code, and copies it', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    render(<CodeBlock language='ts' filename='a.ts' code='const a = 1;' />);
    expect(screen.getByText('a.ts')).toBeInTheDocument();
    expect(document.body.textContent).toContain('const a = 1;');
    await userEvent.click(screen.getByRole('button'));
    expect(writeText).toHaveBeenCalledWith('const a = 1;');
  });

  it('switches between tabs', async () => {
    render(
      <CodeBlock
        language='ts'
        filename='x'
        tabs={[
          { name: 'one.ts', code: 'one()' },
          { name: 'two.ts', code: 'two()' },
        ]}
      />,
    );
    await userEvent.click(screen.getByRole('button', { name: 'two.ts' }));
    expect(document.body.textContent).toContain('two()');
  });
});
