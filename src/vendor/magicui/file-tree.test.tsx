// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CollapseButton, Tree, type TreeViewElement } from './file-tree';

const elements: TreeViewElement[] = [
  {
    id: '1',
    name: 'src',
    children: [
      { id: '2', name: 'index.ts' },
      { id: '3', name: 'components', children: [{ id: '4', name: 'button.tsx' }] },
    ],
  },
  { id: '5', name: 'README.md' },
];

describe('Magic UI/FileTree (vendored, unmodified)', () => {
  it('renders top-level folders and files from the elements prop', () => {
    render(<Tree elements={elements} />);
    expect(screen.getByText('src')).toBeInTheDocument();
    expect(screen.getByText('README.md')).toBeInTheDocument();
  });

  it('reveals a folder’s children only when it is expanded', () => {
    render(<Tree elements={elements} initialExpandedItems={['1']} />);
    // src is expanded → its direct children are visible
    expect(screen.getByText('index.ts')).toBeInTheDocument();
    expect(screen.getByText('components')).toBeInTheDocument();
    // components is collapsed → its child stays hidden
    expect(screen.queryByText('button.tsx')).not.toBeInTheDocument();
  });

  it('expands a nested folder when its trigger is clicked', () => {
    render(<Tree elements={elements} initialExpandedItems={['1']} />);
    fireEvent.click(screen.getByText('components'));
    expect(screen.getByText('button.tsx')).toBeInTheDocument();
  });

  it('renders files as buttons', () => {
    render(<Tree elements={elements} initialExpandedItems={['1']} />);
    const fileButton = screen.getByText('index.ts').closest('button');
    expect(fileButton).not.toBeNull();
    expect(fileButton).toHaveAttribute('type', 'button');
  });

  it('CollapseButton renders an accessible toggle inside the tree', () => {
    render(
      <Tree elements={elements}>
        <CollapseButton elements={elements}>Toggle all</CollapseButton>
      </Tree>,
    );
    expect(screen.getByText('Toggle')).toHaveClass('sr-only');
    expect(screen.getByRole('button', { name: /Toggle all/ })).toBeInTheDocument();
  });
});
