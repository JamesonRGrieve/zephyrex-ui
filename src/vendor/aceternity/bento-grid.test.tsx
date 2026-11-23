// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';
import { BentoGrid, BentoGridItem } from './bento-grid';

describe('Aceternity/BentoGrid (vendored, unmodified)', () => {
  it('lays out items with title, description, header and icon', () => {
    render(
      <BentoGrid className='bg-x'>
        <BentoGridItem title='Speed' description='Fast builds' header={<span>hdr</span>} icon={<span>ico</span>} />
      </BentoGrid>,
    );
    expect(screen.getByText('Speed')).toBeInTheDocument();
    expect(screen.getByText('Fast builds')).toBeInTheDocument();
    expect(screen.getByText('hdr')).toBeInTheDocument();
    expect(screen.getByText('ico')).toBeInTheDocument();
    expect(document.querySelector('.bg-x')).not.toBeNull();
  });
});
