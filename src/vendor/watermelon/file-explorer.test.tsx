// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { FileExplorer, type FileItem } from './file-explorer';

const files: FileItem[] = [
  { name: 'src', type: 'folder', children: [{ name: 'app.tsx' }, { name: 'theme.css' }] },
  { name: 'package.json' },
  { name: 'README.md' },
];

const row = (name: string) => screen.getByRole('button', { name });

describe('Watermelon UI/FileExplorer (vendored, unmodified)', () => {
  it('lists the tree under an Explorer header, folders open, with a top-level count', () => {
    render(<FileExplorer files={files} selectedFile={null} onFileSelect={() => undefined} />);
    expect(screen.getByRole('heading', { name: 'Explorer' })).toBeInTheDocument();
    for (const name of ['src', 'app.tsx', 'theme.css', 'package.json', 'README.md']) {
      expect(row(name)).toBeInTheDocument();
    }
    expect(screen.getByText('3 files')).toBeInTheDocument();
    // children are indented one level (12px per depth)
    expect(row('src').style.paddingLeft).toBe('12px');
    expect(row('app.tsx').style.paddingLeft).toBe('24px');
  });

  it('colours file icons by extension', () => {
    render(<FileExplorer files={files} selectedFile={null} onFileSelect={() => undefined} />);
    const iconClass = (name: string) => row(name).querySelector('svg')?.getAttribute('class') ?? '';
    expect(iconClass('app.tsx')).toContain('text-blue-400');
    expect(iconClass('theme.css')).toContain('text-pink-400');
    expect(iconClass('package.json')).toContain('text-green-400');
    expect(iconClass('README.md')).toContain('text-muted-foreground');
    expect(iconClass('src')).toContain('text-amber-400');
  });

  it('reports file clicks and marks the selected file', () => {
    const onFileSelect = vi.fn();
    render(<FileExplorer files={files} selectedFile='package.json' onFileSelect={onFileSelect} />);
    expect(row('package.json')).toHaveClass('bg-accent');
    expect(row('README.md')).not.toHaveClass('bg-accent');
    fireEvent.click(row('app.tsx'));
    expect(onFileSelect).toHaveBeenCalledWith('app.tsx');
  });

  it('collapses and reopens a folder without selecting it', async () => {
    const onFileSelect = vi.fn();
    render(<FileExplorer files={files} selectedFile={null} onFileSelect={onFileSelect} />);
    fireEvent.click(row('src'));
    await waitFor(() => expect(screen.queryByRole('button', { name: 'app.tsx' })).not.toBeInTheDocument());
    fireEvent.click(row('src'));
    expect(await screen.findByRole('button', { name: 'app.tsx' })).toBeInTheDocument();
    expect(onFileSelect).not.toHaveBeenCalled();
  });

  it('horizontal orientation shows files as pills and leaves folders out', () => {
    const onFileSelect = vi.fn();
    const { container } = render(
      <FileExplorer files={files} selectedFile='README.md' onFileSelect={onFileSelect} orientation='horizontal' />,
    );
    expect(screen.queryByRole('heading', { name: 'Explorer' })).not.toBeInTheDocument();
    expect(screen.getAllByRole('button').map((b) => b.textContent)).toEqual(['package.json', 'README.md']);
    expect(row('README.md')).toHaveClass('bg-accent');
    fireEvent.click(row('package.json'));
    expect(onFileSelect).toHaveBeenCalledWith('package.json');
    expect(container.firstElementChild).toHaveClass('overflow-x-auto');
  });

  it('says "1 file" for a single entry', () => {
    render(<FileExplorer files={[{ name: 'index.ts' }]} selectedFile={null} onFileSelect={() => undefined} />);
    expect(screen.getByText('1 file')).toBeInTheDocument();
  });
});
