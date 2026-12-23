// SPDX-License-Identifier: AGPL-3.0-or-later
import { LiquidMetal as LiquidMetalShader } from '@paper-design/shaders-react';
import { fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { LiquidMetal, LiquidMetalButton } from './liquid-metal';

vi.mock('@paper-design/shaders-react', async () => import('../../../tests/paper-shaders-mock'));

const shaderProps = () => vi.mocked(LiquidMetalShader).mock.lastCall?.[0] as Record<string, unknown>;

describe('Vengeance UI/LiquidMetal (vendored, unmodified)', () => {
  beforeEach(() => {
    // A braced body: an expression body would return the mock, which vitest then runs as teardown.
    vi.mocked(LiquidMetalShader).mockClear();
  });

  it('fills its box with the liquid-metal shader at the upstream defaults', () => {
    const { container } = render(<LiquidMetal className='extra' />);
    expect(container.firstElementChild).toHaveClass('absolute', 'inset-0', 'extra');
    expect(container.querySelector('[data-shader="LiquidMetal"]')).not.toBeNull();
    expect(shaderProps()).toMatchObject({
      colorBack: '#aaaaac',
      colorTint: '#ffffff',
      speed: 0.5,
      repetition: 4,
      distortion: 0.1,
      scale: 1,
      shape: 'none',
      fit: 'cover',
    });
  });

  it('passes its own props through to the shader', () => {
    render(<LiquidMetal colorBack='#111111' colorTint='#ff0000' speed={1.5} repetition={8} distortion={0.6} scale={2} />);
    expect(shaderProps()).toMatchObject({
      colorBack: '#111111',
      colorTint: '#ff0000',
      speed: 1.5,
      repetition: 8,
      distortion: 0.6,
      scale: 2,
    });
  });
});

describe('Vengeance UI/LiquidMetalButton (vendored, unmodified)', () => {
  beforeEach(() => {
    // A braced body: an expression body would return the mock, which vitest then runs as teardown.
    vi.mocked(LiquidMetalShader).mockClear();
  });

  it('is a clickable button with a metal border of the given width', () => {
    const onClick = vi.fn();
    const ref = createRef<HTMLButtonElement>();
    render(
      <LiquidMetalButton ref={ref} onClick={onClick} borderWidth={6}>
        Launch
      </LiquidMetalButton>,
    );
    const button = screen.getByRole('button', { name: 'Launch' });
    expect(ref.current).toBe(button);
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect((button.firstElementChild as HTMLElement).style.padding).toBe('6px');
    expect(shaderProps()).toMatchObject({ colorBack: '#888888', speed: 0.4, distortion: 0.15 });
  });

  it('takes a shader config, an icon and a size', () => {
    render(
      <LiquidMetalButton size='lg' icon={<svg data-testid='icon' />} metalConfig={{ colorBack: '#222222', speed: 1 }}>
        Go
      </LiquidMetalButton>,
    );
    expect(screen.getByTestId('icon').closest('div')).toHaveClass('w-12', 'h-12');
    expect(screen.getByText('Go').parentElement).toHaveClass('py-4');
    expect(shaderProps()).toMatchObject({ colorBack: '#222222', speed: 1, colorTint: '#ffffff' });
  });

  it('can be disabled', () => {
    const onClick = vi.fn();
    render(
      <LiquidMetalButton disabled onClick={onClick}>
        Off
      </LiquidMetalButton>,
    );
    const button = screen.getByRole('button', { name: 'Off' });
    expect(button).toBeDisabled();
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });
});
