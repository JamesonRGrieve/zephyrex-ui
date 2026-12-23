// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI File Tree (Tree/Folder/File) (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { CollapseButton, File as TreeFile, Folder, Tree, type TreeViewElement } from './file-tree';

const elements: TreeViewElement[] = [
  {
    id: '1',
    name: 'src',
    children: [
      { id: '2', name: 'index.ts' },
      {
        id: '3',
        name: 'components',
        children: [
          { id: '4', name: 'button.tsx' },
          { id: '5', name: 'card.tsx' },
        ],
      },
    ],
  },
  { id: '6', name: 'package.json' },
  { id: '7', name: 'README.md' },
];

const meta: Meta<typeof Tree> = {
  title: 'Magic UI/FileTree',
  component: Tree,
  tags: ['autodocs'],
  argTypes: {
    indicator: { control: 'boolean' },
    sort: { control: 'radio', options: ['default', 'none'] },
    dir: { control: 'radio', options: ['ltr', 'rtl'] },
  },
  args: { indicator: true, sort: 'default' },
};
export default meta;

type Story = StoryObj<typeof Tree>;

export const FromElements: Story = {
  render: (args) => (
    <div className='h-72 w-72 rounded-lg border border-border bg-background p-2'>
      <Tree {...args} elements={elements} initialExpandedItems={['1', '3']} />
    </div>
  ),
};

export const Composed: Story = {
  render: (args) => (
    <div className='relative h-72 w-72 rounded-lg border border-border bg-background p-2'>
      <Tree {...args} initialExpandedItems={['1']}>
        <Folder value='1' element='src'>
          <TreeFile value='2'>
            <span>index.ts</span>
          </TreeFile>
        </Folder>
        <TreeFile value='6'>
          <span>package.json</span>
        </TreeFile>
        <CollapseButton elements={elements}>Toggle all</CollapseButton>
      </Tree>
    </div>
  ),
};
