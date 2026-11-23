// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FloatingDock } from './floating-dock';


describe('Aceternity/FloatingDock (vendored, unmodified)', () => {
  it('renders a link per item', () => {
    render(<FloatingDock items={[{ title: 'Home', icon: <span>H</span>, href: '/' }, { title: 'Docs', icon: <span>D</span>, href: '/docs' }]} />);
    const hrefs = screen.getAllByRole('link').map((a) => a.getAttribute('href'));
    expect(hrefs).toContain('/');
    expect(hrefs).toContain('/docs');
  });
});
