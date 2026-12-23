// SPDX-License-Identifier: AGPL-3.0-or-later
import { createEvent, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  DropzoneFileTypeGlyph,
  DropzoneUploadFileList,
  DropzoneUploadFileRow,
  FileTypePlaceholder,
  HaloDropzone,
  fileKey,
  formatFileBytes,
  inferPlaceholderKind,
} from './halo-dropzone';

const fileOf = (name: string, type = '', size = 3) => new File(['x'.repeat(size)], name, { type, lastModified: 7 });
const zone = () => document.querySelector('label[for]') as HTMLElement;
const input = (container: HTMLElement) => container.querySelector('input[type="file"]') as HTMLInputElement;
const surface = (container: HTMLElement) => container.querySelector('.rounded-\\[15px\\]') as HTMLElement;
const pick = (container: HTMLElement, ...files: File[]) => fireEvent.change(input(container), { target: { files } });
// testing-library copies `dataTransfer` onto a fresh DataTransfer as read-only own properties, so pass only `files`
// and read `dropEffect` back from the event's own DataTransfer, whose field the handler can still write.
const dragOverEffect = (target: HTMLElement, files: File[]) => {
  const event = createEvent.dragOver(target, { dataTransfer: { files } });
  fireEvent(target, event);
  return (event as DragEvent).dataTransfer?.dropEffect;
};

describe('Cult UI/HaloDropzone (vendored, unmodified)', () => {
  beforeEach(() => {
    let next = 0;
    vi.spyOn(URL, 'createObjectURL').mockImplementation(() => `blob:preview-${(next += 1)}`);
    vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => undefined);
  });
  afterEach(() => vi.restoreAllMocks());

  it('invites a drop or a browse, backed by a hidden file input', () => {
    const { container } = render(<HaloDropzone accept='image/*' multiple className='extra' />);
    expect(container.firstElementChild).toHaveClass('extra');
    const label = zone();
    expect(label).toHaveAttribute('aria-label', 'Drop files here or browse');
    expect(label).toHaveAttribute('tabindex', '0');
    expect(label).toHaveAttribute('for', input(container).id);
    expect(input(container)).toHaveAttribute('accept', 'image/*');
    expect(input(container).multiple).toBe(true);
    expect(input(container)).toHaveClass('sr-only');
    expect(screen.getByText('PNG, JPG, PDF up to 10MB')).toBeInTheDocument();
    expect(container.querySelector('svg.lucide-upload')).not.toBeNull();
  });

  it('reports picked files, shows them as thumbnails, and clears itself after the reset delay', async () => {
    const onFiles = vi.fn();
    const { container } = render(<HaloDropzone multiple onFiles={onFiles} successResetMs={300} />);
    const photo = fileOf('photo.png', 'image/png');
    const report = fileOf('report.pdf', 'application/pdf');
    pick(container, photo, report);
    expect(onFiles).toHaveBeenCalledWith([photo, report]);
    expect(input(container).value).toBe('');
    expect(zone()).toHaveAttribute('aria-label', 'Upload complete: 2 files: photo.png, report.pdf');
    expect(await screen.findByText('Upload complete')).toBeInTheDocument();
    const thumbs = screen.getAllByRole('listitem');
    expect(thumbs.map((thumb) => thumb.textContent)).toEqual(['photo.png', 'report.pdf']);
    expect(thumbs[0]?.querySelector('img')).toHaveAttribute('src', 'blob:preview-1');
    expect(thumbs[1]?.querySelector('svg')).toHaveAttribute('viewBox', '0 0 75.32 92.604');
    await waitFor(() => expect(zone()).toHaveAttribute('aria-label', 'Drop files here or browse'));
    // The preview URL is revoked in a passive-effect cleanup, which can land after the render that resets the label.
    await waitFor(() => expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:preview-1'));
  });

  it('names a single file in its label and keeps success until the next pick when the delay is 0', async () => {
    const { container } = render(<HaloDropzone successResetMs={0} successLabel='Got it' showSuccessThumbnails={false} />);
    pick(container, fileOf('notes.txt', 'text/plain'));
    expect(zone()).toHaveAttribute('aria-label', 'Got it: notes.txt');
    expect(await screen.findByText('Got it')).toBeInTheDocument();
    expect(screen.queryByRole('list')).toBeNull();
    await new Promise((resolve) => {
      setTimeout(resolve, 100);
    });
    expect(zone()).toHaveAttribute('aria-label', 'Got it: notes.txt');
    pick(container);
    expect(zone()).toHaveAttribute('aria-label', 'Got it: notes.txt');
  });

  it('lights up while files are dragged over it and takes them on drop', () => {
    const onFiles = vi.fn();
    const { container } = render(<HaloDropzone onFiles={onFiles} />);
    const label = zone();
    fireEvent.dragEnter(label);
    fireEvent.dragEnter(label);
    expect(surface(container)).toHaveClass('shadow-md');
    fireEvent.dragLeave(label);
    expect(surface(container)).toHaveClass('shadow-md');
    fireEvent.dragLeave(label);
    expect(surface(container)).not.toHaveClass('shadow-md');
    const files = [fileOf('a.csv', 'text/csv')];
    expect(dragOverEffect(label, files)).toBe('copy');
    fireEvent.dragEnter(label);
    fireEvent.drop(label, { dataTransfer: { files } });
    expect(surface(container)).not.toHaveClass('shadow-md');
    expect(onFiles).toHaveBeenCalledWith(files);
  });

  it('opens the file picker from Enter or Space', () => {
    const click = vi.spyOn(HTMLInputElement.prototype, 'click').mockImplementation(() => undefined);
    render(<HaloDropzone />);
    fireEvent.keyDown(zone(), { key: 'Enter' });
    fireEvent.keyDown(zone(), { key: ' ' });
    fireEvent.keyDown(zone(), { key: 'a' });
    expect(click).toHaveBeenCalledTimes(2);
  });

  it('ignores every input while disabled', () => {
    const click = vi.spyOn(HTMLInputElement.prototype, 'click').mockImplementation(() => undefined);
    const onFiles = vi.fn();
    const { container } = render(<HaloDropzone disabled onFiles={onFiles} />);
    const label = zone();
    expect(label).toHaveAttribute('aria-disabled', 'true');
    expect(label).toHaveAttribute('tabindex', '-1');
    expect(label).toHaveClass('pointer-events-none', 'opacity-60');
    expect(input(container)).toBeDisabled();
    const files = [fileOf('a.txt')];
    fireEvent.dragEnter(label);
    expect(surface(container)).not.toHaveClass('shadow-md');
    expect(dragOverEffect(label, files)).toBe('none');
    fireEvent.drop(label, { dataTransfer: { files } });
    fireEvent.keyDown(label, { key: 'Enter' });
    pick(container, fileOf('b.txt'));
    expect(onFiles).not.toHaveBeenCalled();
    expect(click).not.toHaveBeenCalled();
  });

  it('takes a custom idle icon and can hide the format hint', () => {
    const { container } = render(<HaloDropzone idleIcon={<span>⇪</span>} formatHint={null} emptyLabel='Drop a CSV' />);
    expect(screen.getByLabelText('Drop a CSV', { selector: 'label' })).toBeInTheDocument();
    expect(screen.getByText('⇪')).toBeInTheDocument();
    expect(container.querySelector('svg.lucide-upload')).toBeNull();
    expect(screen.queryByText('PNG, JPG, PDF up to 10MB')).toBeNull();
  });
});

describe('Cult UI/HaloDropzone helpers (vendored, unmodified)', () => {
  beforeEach(() => {
    vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:row');
    vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => undefined);
  });
  afterEach(() => vi.restoreAllMocks());

  it('keys files by name, size and modified time, and formats byte counts', () => {
    expect(fileKey(fileOf('a.txt', '', 5))).toBe('a.txt-5-7');
    expect([-1, Number.NaN, 0, 1023, 1024, 9.5 * 1024, 20 * 1024, 3.25 * 1024 * 1024].map(formatFileBytes)).toEqual([
      '—',
      '—',
      '0 B',
      '1023 B',
      '1.0 KB',
      '9.5 KB',
      '20 KB',
      '3.3 MB',
    ]);
  });

  it.each([
    ['a.pdf', '', 'pdf'],
    ['a', 'application/pdf', 'pdf'],
    ['a.docx', '', 'doc'],
    ['a', 'application/msword', 'doc'],
    ['a.csv', '', 'sheet'],
    ['a', 'application/vnd.ms-excel', 'sheet'],
    ['a.txt', '', 'txt'],
    ['a', 'application/json', 'json'],
    ['a.mdx', '', 'md'],
    ['a.pptx', '', 'ppt'],
    ['a.zip', 'application/zip', 'generic'],
  ])('reads %s (%s) as a %s file', (name, type, kind) => {
    expect(inferPlaceholderKind(fileOf(name, type))).toBe(kind);
  });

  it.each([
    ['page.html', '0 0 452 520'],
    ['style.css', '0 0 512 512'],
    ['doc.pdf', '0 0 75.32 92.604'],
    ['letter.docx', '0 0 486 500'],
    ['sheet.xlsx', '0 0 486 500'],
    ['deck.pptx', '60 78.75 581.25 562.5'],
    ['readme.md', '0 0 208 128'],
    ['schema.json', '0 0 256 220'],
  ])('draws %s with its file-type mark', (name, viewBox) => {
    const { container } = render(<DropzoneFileTypeGlyph file={fileOf(name)} />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('viewBox', viewBox);
    expect(svg).toHaveAttribute('aria-hidden', 'true');
  });

  it('falls back to lucide file icons for text and unknown files, and prefixes Office gradient ids', () => {
    const { container } = render(
      <>
        <DropzoneFileTypeGlyph file={fileOf('a.txt')} />
        <DropzoneFileTypeGlyph file={fileOf('a.bin')} />
        <DropzoneFileTypeGlyph file={fileOf('a.docx')} />
        <DropzoneFileTypeGlyph file={fileOf('b.docx')} />
      </>,
    );
    expect(container.querySelector('svg.lucide-file-text')).not.toBeNull();
    expect(container.querySelector('svg.lucide-file')).not.toBeNull();
    const ids = [...container.querySelectorAll('[id$="microsoft_word__a"]')].map((node) => node.id);
    expect(ids).toHaveLength(2);
    expect(ids[0]).not.toBe(ids[1]);
  });

  it('shows an upload row with size, a clamped progress bar and a remove button', () => {
    const onRemove = vi.fn();
    const { rerender } = render(<DropzoneUploadFileRow file={fileOf('data.csv', 'text/csv', 2048)} progress={42.4} onRemove={onRemove} />);
    expect(screen.getByText('data.csv')).toBeInTheDocument();
    expect(screen.getByText('2.0 KB')).toBeInTheDocument();
    const bar = screen.getByRole('progressbar');
    expect(bar).toHaveAttribute('aria-valuenow', '42');
    expect((bar.firstElementChild as HTMLElement).style.width).toBe('42.4%');
    expect(screen.getByText('42%')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Remove data.csv' }));
    expect(onRemove).toHaveBeenCalledOnce();
    rerender(<DropzoneUploadFileRow file={fileOf('data.csv', 'text/csv', 2048)} progress={140} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100');
    expect(screen.queryByRole('button')).toBeNull();
    rerender(<DropzoneUploadFileRow file={fileOf('data.csv', 'text/csv', 2048)} progress={10} complete />);
    expect(screen.getByText('100%')).toBeInTheDocument();
    expect(screen.getByRole('progressbar').firstElementChild).toHaveClass('bg-emerald-500/90');
  });

  it('previews an image row from a blob URL and releases it on unmount', async () => {
    const { container, unmount } = render(<DropzoneUploadFileRow file={fileOf('cat.webp')} progress={0} />);
    await waitFor(() => expect(container.querySelector('img')).toHaveAttribute('src', 'blob:row'));
    unmount();
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:row');
  });

  it('lists queued uploads, finished ones at 100%, and removes by id', () => {
    const onRemove = vi.fn();
    const { container, rerender } = render(<DropzoneUploadFileList items={[]} onRemove={onRemove} />);
    expect(container.firstChild).toBeNull();
    rerender(
      <DropzoneUploadFileList
        className='queue'
        onRemove={onRemove}
        items={[
          { id: 'one', file: fileOf('one.txt'), progress: 30, done: false },
          { id: 'two', file: fileOf('two.txt'), progress: 30, done: true },
        ]}
      />,
    );
    expect(screen.getByRole('list')).toHaveClass('queue');
    expect(screen.getAllByRole('progressbar').map((bar) => bar.getAttribute('aria-valuenow'))).toEqual(['30', '100']);
    fireEvent.click(screen.getByRole('button', { name: 'Remove two.txt' }));
    expect(onRemove).toHaveBeenCalledWith('two');
  });

  it('labels document placeholders with a coloured badge, except the generic one', () => {
    const { container, rerender } = render(<FileTypePlaceholder kind='sheet' className='ph' />);
    expect(container.firstElementChild).toHaveClass('ph');
    expect(screen.getByText('XLX')).toHaveClass('bg-[#059669]');
    expect(container.querySelectorAll('.aspect-square')).toHaveLength(16);
    rerender(<FileTypePlaceholder kind='generic' />);
    expect(container.querySelector('span')).toBeNull();
  });
});
