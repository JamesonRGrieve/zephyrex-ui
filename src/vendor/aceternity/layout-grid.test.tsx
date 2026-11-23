// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { LayoutGrid } from './layout-grid';
import { sampleImage } from './samples.fixture';

describe('Aceternity/LayoutGrid (vendored, unmodified)', () => {
  it('renders a thumbnail per card and expands one on click', async () => {
    const { container } = render(<LayoutGrid cards={[0, 1].map((i) => ({ id: i + 1, content: <p>{`detail ${i}`}</p>, className: 'col-span-1', thumbnail: sampleImage(i) }))} />);
    const thumbs = container.querySelectorAll('img');
    expect(thumbs).toHaveLength(2);
    await userEvent.click(thumbs[0] as HTMLElement);
    expect(screen.getByText('detail 0')).toBeInTheDocument();
  });
});
