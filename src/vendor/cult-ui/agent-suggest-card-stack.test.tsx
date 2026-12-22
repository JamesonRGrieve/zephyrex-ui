// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  AgentSuggestBotBadge,
  AgentSuggestCardFrame,
  AgentSuggestCardStack,
  AgentSuggestCommitButton,
  EyeIcon,
  VercelLogo,
} from './agent-suggest-card-stack';

const slot = (container: HTMLElement, name: string) => container.querySelector(`[data-slot="${name}"]`);
// A progress track's coloured bars are the rects inside its clip group.
const barWidths = (container: HTMLElement, name: string) =>
  [...(slot(container, name)?.querySelectorAll('g[clip-path] > rect') ?? [])].map((rect) => rect.getAttribute('width'));

describe('Cult UI/AgentSuggestCardStack (vendored, unmodified)', () => {
  it('draws a titled 444 x 178 card stack with its default copy', () => {
    const { container } = render(<AgentSuggestCardStack className='extra' />);
    const svg = container.querySelector('svg[data-slot="agent-suggest"]');
    expect(svg).toHaveClass('agent-suggest-theme', 'extra');
    expect(svg).toHaveAttribute('width', '444');
    expect(svg).toHaveAttribute('viewBox', '0 0 444 178');
    expect(screen.getByTitle('Agent suggestion card stack')).toBeInTheDocument();
    for (const text of ['Adding a #5347', 'Open', 'Commit to main', 'now']) {
      expect(screen.getByText(text)).toBeInTheDocument();
    }
    expect(screen.getAllByText('Vercel')).toHaveLength(2);
    expect(screen.getAllByText('bot')).toHaveLength(2);
    expect(container.querySelectorAll('[data-slot="agent-suggest-vercel-logo"]')).toHaveLength(2);
  });

  it('gives each instance its own filter and clip ids', () => {
    const { container } = render(
      <>
        <AgentSuggestCardStack />
        <AgentSuggestCardStack />
      </>,
    );
    const ids = [...container.querySelectorAll('filter, clipPath')].map((node) => node.id);
    expect(ids).toHaveLength(8);
    expect(new Set(ids).size).toBe(8);
    const header = container.querySelector('[data-slot="agent-suggest-header-card"]');
    expect(header?.getAttribute('filter')).toBe(`url(#${ids[0]})`);
  });

  it('sizes the progress bars from each suggestion', () => {
    const { container } = render(
      <AgentSuggestCardStack
        suggestions={[
          { id: 'a', title: 'Preview', progress: 50, status: 'success' },
          { id: 'b', title: 'Production', progress: 20, status: 'error' },
        ]}
        errorColor='#f00'
      />,
    );
    expect(screen.getByText('Preview')).toBeInTheDocument();
    expect(screen.getByText('Production')).toBeInTheDocument();
    expect(barWidths(container, 'agent-suggest-progress-primary')).toEqual([String(50 * 3.76)]);
    const secondary = slot(container, 'agent-suggest-progress-secondary')?.querySelector('g[clip-path] > rect');
    expect(secondary).toHaveAttribute('width', String(20 * 3.52));
    expect(secondary).toHaveAttribute('fill', '#f00');
  });

  it('splits a mixed result into success and error bands', () => {
    const { container } = render(
      <AgentSuggestCardStack
        suggestions={[
          { id: 'a', title: 'One', progress: 1, status: 'success' },
          { id: 'b', title: 'Two', progress: 1, status: 'mixed', mixedProgress: { success: 50, error: 50 } },
        ]}
      />,
    );
    // A tiny progress still shows a minimum bar.
    expect(barWidths(container, 'agent-suggest-progress-primary')).toEqual(['29']);
    const bands = barWidths(container, 'agent-suggest-progress-secondary');
    expect(bands).toEqual(['352', '176', '176']);
    expect(slot(container, 'agent-suggest-progress-secondary')?.querySelector('line')).not.toBeNull();
  });

  it('falls back to its sample rows and takes a custom icon, size and labels', () => {
    const { container } = render(
      <AgentSuggestCardStack
        suggestions={[]}
        width={222}
        height={89}
        headerTitle='Ship it'
        headerBadge='Draft'
        commitButtonText='Merge'
        logoIcon={<circle data-testid='mark' r='4' />}
      />,
    );
    expect(container.querySelector('svg')).toHaveAttribute('height', '89');
    expect(screen.getByText('Ship it')).toBeInTheDocument();
    expect(screen.getByText('Draft')).toBeInTheDocument();
    expect(screen.getByText('Merge')).toBeInTheDocument();
    expect(screen.getAllByTestId('mark')).toHaveLength(2);
    expect(screen.getAllByText('Vercel')).toHaveLength(2);
    expect(container.querySelector('[data-slot="agent-suggest-vercel-logo"]')).toBeNull();
  });

  it('exports its parts for reuse', () => {
    const { container } = render(
      <svg>
        <AgentSuggestCardFrame x={10} y={20} width={100} height={50} fill='#fff' stroke='#000' />
        <AgentSuggestBotBadge x={0} y={0} strokeColor='#ccc' textColor='#333' />
        <AgentSuggestCommitButton text='Go' fill='#eee' stroke='#ccc' textColor='#111' />
      </svg>,
    );
    const [body, outline] = container.querySelectorAll('[data-slot="agent-suggest-card-frame"] rect');
    expect(body).toHaveAttribute('rx', '12');
    expect(outline).toHaveAttribute('width', '101');
    expect(outline).toHaveAttribute('x', '9.5');
    expect(screen.getByText('bot')).toHaveAttribute('fill', '#333');
    expect(screen.getByText('Go')).toHaveAttribute('fill', '#111');
    render(
      <>
        <VercelLogo size={24} color='#f0f' />
        <EyeIcon />
      </>,
    );
    const logo = document.querySelector('[data-slot="agent-suggest-vercel-logo"]');
    expect(logo).toHaveAttribute('width', '24');
    expect(logo?.querySelector('path')).toHaveAttribute('fill', '#f0f');
    expect(document.querySelector('[data-slot="agent-suggest-eye-icon"] path')).toHaveAttribute('fill', '#7D7D7D');
  });
});
