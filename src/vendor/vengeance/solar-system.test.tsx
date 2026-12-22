// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { type OrbitConfig, SolarSystem } from './solar-system';

const cardOf = (label: string) => screen.getByText(label).parentElement as HTMLElement;
const slotOf = (label: string) => cardOf(label).parentElement as HTMLElement;
const laserOf = (label: string) => slotOf(label).firstElementChild as HTMLElement;

describe('Vengeance UI/SolarSystem (vendored, unmodified)', () => {
  it('orbits the eight default technologies around the default core icon', () => {
    const { container } = render(<SolarSystem />);
    for (const label of ['React', 'Next.js', 'Flutter', 'Vue.js', 'TypeScript', 'Python', 'Rust', 'Go']) {
      expect(cardOf(label)).toHaveClass('orbit-logo-card');
    }
    expect(container.querySelector('svg.lucide-orbit')).not.toBeNull();
    expect(container.querySelectorAll('.orbit-logo-card')).toHaveLength(8);
  });

  it('spaces each ring evenly by delaying its planets along one shared period', () => {
    render(<SolarSystem />);
    expect(['React', 'Next.js', 'Flutter', 'Vue.js'].map((l) => slotOf(l).style.animationDelay)).toEqual([
      '0s',
      '-5s',
      '-10s',
      '-15s',
    ]);
    expect(slotOf('React').style.animationDuration).toBe('20s');
    expect(slotOf('Rust').style.animationDuration).toBe('48s');
    expect(slotOf('Go').style.animationDelay).toBe('-24s');
  });

  it('applies the speed multiplier and pause state to planets and dust', () => {
    const { container } = render(<SolarSystem speedMultiplier={2} isPaused />);
    expect(slotOf('React').style.animationDuration).toBe('10s');
    expect(slotOf('React').style.animationPlayState).toBe('paused');
    expect(cardOf('React').style.animationPlayState).toBe('paused');
    const dust = [...container.querySelectorAll<HTMLElement>('.animate-custom-orbit.opacity-40')];
    expect(dust).toHaveLength(7);
    expect(dust.every((d) => d.style.animationDuration === '12s' && d.style.animationPlayState === 'paused')).toBe(true);
  });

  it('lights the laser to a hovered planet and raises it, then settles on leave', () => {
    render(<SolarSystem />);
    expect(laserOf('Python').style.opacity).toBe('0');
    fireEvent.mouseEnter(cardOf('Python'));
    expect(laserOf('Python').style.opacity).toBe('1');
    expect(slotOf('Python').style.zIndex).toBe('30');
    expect(cardOf('Python').style.borderColor).not.toBe('');
    expect(laserOf('React').style.opacity).toBe('0');
    fireEvent.mouseLeave(cardOf('Python'));
    expect(laserOf('Python').style.opacity).toBe('0');
    expect(slotOf('Python').style.zIndex).toBe('10');
  });

  it('takes a custom core logo and custom orbits, and forwards its ref and props', () => {
    const orbits: OrbitConfig[] = [
      {
        id: 'only',
        name: 'Only',
        radiusClass: '120px',
        radiusPx: 120,
        speed: 10,
        items: [
          { id: 'a', label: 'Alpha', color: '#f00', svg: <svg data-testid='alpha-icon' /> },
          { id: 'b', label: 'Beta', color: '#0f0', svg: <svg /> },
        ],
      },
    ];
    const ref = createRef<HTMLDivElement>();
    const { rerender } = render(
      <SolarSystem ref={ref} orbits={orbits} centerLogo='/core.png' centerLogoAlt='Our engine' aria-label='Stack' />,
    );
    expect(ref.current).toBe(screen.getByLabelText('Stack'));
    expect(screen.getByRole('img', { name: 'Our engine' })).toHaveAttribute('src', '/core.png');
    expect(screen.getByTestId('alpha-icon')).toBeInTheDocument();
    expect(slotOf('Beta').style.animationDelay).toBe('-5s');
    expect(screen.queryByText('React')).toBeNull();
    rerender(<SolarSystem orbits={orbits} centerLogo={<span>Core</span>} />);
    expect(screen.getByText('Core')).toBeInTheDocument();
  });
});
