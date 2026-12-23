// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import type * as THREE from 'three';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { BackgroundCubesGrid } from './background-cubes-grid';

// WebGL cannot run under happy-dom: the renderer and the post-processing passes become
// recorders that accept any call, so the component's own scene setup and teardown still run.
const gpu = vi.hoisted(() => {
  const calls: string[] = [];
  const recorder = (name: string): object =>
    new Proxy(
      {},
      {
        get: (target: Record<string | symbol, unknown>, key) => {
          if (key in target) return target[key];
          if (key === 'then') return undefined;
          if (key === 'shadowMap' || key === 'domElement' || key === 'capabilities') return (target[key] = {});
          return (...args: unknown[]) => {
            calls.push(`${name}.${String(key)}`);
            return args[0];
          };
        },
        set: (target: Record<string | symbol, unknown>, key, value) => {
          target[key] = value;
          return true;
        },
      },
    );
  const ctor = (name: string) =>
    function Recorder() {
      calls.push(`new ${name}`);
      return recorder(name);
    };
  return { calls, ctor };
});

vi.mock('three', async (importOriginal) => ({ ...(await importOriginal<typeof THREE>()), WebGLRenderer: gpu.ctor('renderer') }));
vi.mock('three/examples/jsm/postprocessing/EffectComposer.js', () => ({ EffectComposer: gpu.ctor('composer') }));
vi.mock('three/examples/jsm/postprocessing/RenderPass.js', () => ({ RenderPass: gpu.ctor('renderPass') }));
vi.mock('three/examples/jsm/postprocessing/ShaderPass.js', () => ({ ShaderPass: gpu.ctor('shaderPass') }));
vi.mock('three/examples/jsm/postprocessing/OutputPass.js', () => ({ OutputPass: gpu.ctor('outputPass') }));

afterEach(() => {
  gpu.calls.length = 0;
});

describe('Aceternity/BackgroundCubesGrid (vendored, unmodified)', () => {
  it('renders the isometric variant by default and disposes its renderer on unmount', () => {
    const { container, unmount } = render(<BackgroundCubesGrid className='bc-x' topColor='#112233' />);
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass('bc-x', 'absolute', 'inset-0');
    expect(root).toHaveAttribute('aria-hidden', 'true');
    expect(root.style.backgroundColor).toBe('#112233');
    expect(gpu.calls).toContain('renderer.setClearColor');
    expect(gpu.calls).not.toContain('new composer');
    unmount();
    expect(gpu.calls).toContain('renderer.dispose');
  });

  it('builds a post-processed scene for the perspective variant', () => {
    const { container, unmount } = render(<BackgroundCubesGrid variant='perspective' backgroundColor='#000000' />);
    expect((container.firstElementChild as HTMLElement).style.backgroundColor).toBe('#000000');
    expect(gpu.calls).toEqual(expect.arrayContaining(['new composer', 'new renderPass', 'new shaderPass', 'new outputPass', 'composer.addPass']));
    unmount();
    expect(gpu.calls).toEqual(expect.arrayContaining(['composer.dispose', 'renderer.dispose']));
  });
});
