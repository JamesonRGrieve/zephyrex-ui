// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Watermelon UI FileExplorer (MIT), unmodified. The selection
// is the caller's state, so the stories keep it in a small wrapper.
import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { FileExplorer, type FileItem } from './file-explorer';

const tree: FileItem[] = [
  {
    name: 'src',
    type: 'folder',
    children: [
      { name: 'app.tsx' },
      { name: 'globals.css' },
      { name: 'components', type: 'folder', children: [{ name: 'button.tsx' }, { name: 'card.tsx' }] },
    ],
  },
  { name: 'package.json' },
  { name: 'tsconfig.json' },
  { name: 'README.md' },
];

function Explorer({
  files,
  orientation,
}: {
  files: FileItem[];
  orientation?: 'vertical' | 'horizontal';
}) {
  const [selected, setSelected] = useState<string | null>('app.tsx');
  return (
    <div className={orientation === 'horizontal' ? 'w-[32rem] rounded-lg border' : 'h-96 w-64 rounded-lg border'}>
      <FileExplorer files={files} selectedFile={selected} onFileSelect={setSelected} orientation={orientation} />
    </div>
  );
}

const meta: Meta<typeof Explorer> = {
  title: 'Watermelon UI/FileExplorer',
  component: Explorer,
  tags: ['autodocs'],
  argTypes: { orientation: { control: 'inline-radio', options: ['vertical', 'horizontal'] } },
  args: { files: tree, orientation: 'vertical' },
};
export default meta;

type Story = StoryObj<typeof Explorer>;

export const Tree: Story = {};

export const Tabs: Story = {
  args: {
    orientation: 'horizontal',
    files: [{ name: 'app.tsx' }, { name: 'globals.css' }, { name: 'package.json' }, { name: 'README.md' }],
  },
};
