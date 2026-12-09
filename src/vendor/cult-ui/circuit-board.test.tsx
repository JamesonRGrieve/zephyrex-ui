// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CircuitBoard } from './circuit-board';

const CARDS = [
  ['React', 'https://react.dev', '0s'],
  ['Turbopack', 'https://turbo.build/pack', '0.8s'],
  ['Speedy Web Compiler', 'https://swc.rs', '1.6s'],
] as const;

describe('Cult UI/CircuitBoard (vendored, unmodified)', () => {
  it('draws the circuit as a labelled image around a "Powered By" chip', () => {
    const { container } = render(<CircuitBoard />);
    const circuit = screen.getByRole('img', { name: 'Circuit lines connecting to a CPU chip labeled Powered By' });
    expect(circuit).toHaveAttribute('viewBox', '0 0 891 264');
    expect(screen.getByText('Powered By')).toBeInTheDocument();
    // Six pins along the top and bottom, two on each side.
    expect(container.querySelectorAll('span.rounded-\\[1px\\]')).toHaveLength(16);
    expect(container.querySelector('style')?.textContent).toContain('@keyframes pulse-glow');
  });

  it('points every gradient reference at a definition with an id unique to the instance', () => {
    const { container } = render(
      <>
        <CircuitBoard />
        <CircuitBoard />
      </>,
    );
    const [first, second] = screen.getAllByRole('img');
    const ids = (svg: Element | undefined) => [...(svg?.querySelectorAll('[id]') ?? [])].map((node) => node.id);
    const firstIds = ids(first);
    expect(firstIds.length).toBeGreaterThan(0);
    for (const id of ids(second)) {
      expect(firstIds).not.toContain(id);
    }
    const references = [...(first?.querySelectorAll('[stroke^="url(#"], [fill^="url(#"]') ?? [])].map((node) =>
      (node.getAttribute('stroke') ?? node.getAttribute('fill'))?.slice(5, -1),
    );
    expect(references.length).toBeGreaterThan(0);
    for (const reference of references) {
      expect(firstIds).toContain(reference);
    }
    expect(container.querySelectorAll('svg[role="img"]')).toHaveLength(2);
  });

  it('links three technology cards that open in a new tab, each with its own glow timing', () => {
    render(<CircuitBoard />);
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(3);
    CARDS.forEach(([name, href, delay], index) => {
      const link = links[index] as HTMLElement;
      expect(screen.getByRole('heading', { level: 3, name })).toBeInTheDocument();
      expect(link).toHaveAttribute('href', href);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      expect(link.querySelector('svg.lucide-arrow-up-right')).not.toBeNull();
      expect((link.firstElementChild as HTMLElement).style.animation).toContain(`${delay} infinite`);
    });
    expect(links[0]).toHaveTextContent(/built on the latest React features/);
    expect(links[1]).toHaveTextContent(/written in Rust/);
  });

  it('fades the cards in from hidden', async () => {
    render(<CircuitBoard />);
    const grid = screen.getAllByRole('link')[0]?.parentElement as HTMLElement;
    await waitFor(() => expect(grid.style.opacity).toBe('1'), { timeout: 3000 });
  });
});
