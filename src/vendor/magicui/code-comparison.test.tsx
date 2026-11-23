// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CodeComparison } from './code-comparison';

const props = {
  beforeCode: 'const before = 1;',
  afterCode: 'const after = 2;',
  language: 'typescript',
  filename: 'example.ts',
  lightTheme: 'github-light',
  darkTheme: 'github-dark',
};

describe('Magic UI/CodeComparison (vendored, unmodified)', () => {
  it('shows the filename on both the before and after panels', () => {
    render(<CodeComparison {...props} />);
    expect(screen.getAllByText('example.ts')).toHaveLength(2);
  });

  it('labels the two panels before and after', () => {
    render(<CodeComparison {...props} />);
    expect(screen.getByText('before')).toBeInTheDocument();
    expect(screen.getByText('after')).toBeInTheDocument();
  });

  it('renders a VS divider between the panels', () => {
    render(<CodeComparison {...props} />);
    expect(screen.getByText('VS')).toBeInTheDocument();
  });

  it('renders the raw code before async highlighting resolves', () => {
    const { container } = render(<CodeComparison {...props} />);
    expect(container.textContent).toContain('const before = 1;');
    expect(container.textContent).toContain('const after = 2;');
    expect(container.querySelectorAll('pre').length).toBeGreaterThanOrEqual(2);
  });
});
