// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { restoreStubs, stubAnimationFrame, stubCanvas } from '../../../tests/vendor-stubs';
import { CloudShader } from './cloud-shader';

beforeEach(() => {
  stubAnimationFrame();
});
afterEach(() => {
  restoreStubs();
});

describe('Aceternity/CloudShader (vendored, unmodified)', () => {
  it('centres children above the shader canvas', () => {
    stubCanvas();
    const { container } = render(<CloudShader className='cs-x'><span>Sky</span></CloudShader>);
    expect(container.firstElementChild).toHaveClass('cs-x');
    expect(container.querySelector('canvas')).toHaveClass('pointer-events-none');
    expect(screen.getByText('Sky').parentElement).toHaveClass('z-10');
  });

  it('renders no content layer without children', () => {
    stubCanvas();
    const { container } = render(<CloudShader />);
    expect(container.firstElementChild?.children).toHaveLength(1);
  });

  it('draws a frame each tick and frees its GL program on unmount', async () => {
    const gl = stubCanvas(['drawArrays', 'deleteProgram']);
    const { unmount } = render(<CloudShader />);
    await vi.waitFor(() => expect(gl.drawArrays).toHaveBeenCalledWith(expect.anything(), 0, 3));
    unmount();
    expect(gl.deleteProgram).toHaveBeenCalled();
  });
});
