// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI HaloDropzone (MIT), unmodified.
// Its file-type glyphs include Microsoft Office, PDF, HTML5, CSS and JSON Schema marks,
// third-party trademarks (see PROVENANCE).
import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { DropzoneUploadFileList, FileTypePlaceholder, HaloDropzone, type QueuedFile } from './halo-dropzone';

const meta: Meta<typeof HaloDropzone> = {
  title: 'Cult UI/HaloDropzone',
  component: HaloDropzone,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof HaloDropzone>;

export const Default: Story = {};
export const MultipleImages: Story = { args: { multiple: true, accept: 'image/*', formatHint: 'PNG or JPG, up to 5 files' } };
export const Opaque: Story = { args: { translucent: false, successResetMs: 0 } };
export const Disabled: Story = { args: { disabled: true } };
export const NoHint: Story = { args: { formatHint: null, emptyLabel: 'Drop a CSV to import' } };

function WithUploadList() {
  const [items, setItems] = useState<QueuedFile[]>([]);
  return (
    <div className='flex w-full max-w-2xl flex-col gap-4'>
      <HaloDropzone
        multiple
        showSuccessThumbnails={false}
        onFiles={(files) =>
          setItems((current) => [
            ...current,
            ...files.map((file, i) => ({ id: `${file.name}-${Date.now()}-${i}`, file, progress: 40, done: false })),
          ])
        }
      />
      <DropzoneUploadFileList items={items} onRemove={(id) => setItems((current) => current.filter((item) => item.id !== id))} />
    </div>
  );
}
export const UploadList: Story = { render: () => <WithUploadList /> };

export const Placeholders: Story = {
  render: () => (
    <div className='grid grid-cols-4 gap-4'>
      {(['generic', 'pdf', 'doc', 'sheet', 'txt', 'json', 'md', 'ppt'] as const).map((kind) => (
        <FileTypePlaceholder key={kind} kind={kind} className='h-32' />
      ))}
    </div>
  ),
};
