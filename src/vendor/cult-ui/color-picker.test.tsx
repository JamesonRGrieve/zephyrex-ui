// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import DefaultPicker, { ColorPicker } from './color-picker';

const open = (label: RegExp) => fireEvent.click(screen.getByRole('button', { name: label }));
const input = () => screen.getByPlaceholderText('#RRGGBB or hsl(h, s%, l%)') as HTMLInputElement;

describe('Cult UI/ColorPicker (vendored, unmodified)', () => {
  it('normalises a hex colour and reports it as hsl', () => {
    const onChange = vi.fn();
    render(<ColorPicker color='#ff0000' onChange={onChange} />);
    expect(screen.getByRole('button', { name: /#FF0000/ })).toBeInTheDocument();
    expect(onChange).toHaveBeenLastCalledWith('hsl(0.0, 100.0%, 50.0%)');
  });

  it('opens a popover with an editable value and presets', () => {
    const onChange = vi.fn();
    render(<DefaultPicker color='#000000' onChange={onChange} />);
    open(/#000000/);
    expect(input().value).toBe('#000000');
    fireEvent.change(input(), { target: { value: '#00ff00' } });
    expect(onChange).toHaveBeenLastCalledWith('hsl(120.0, 100.0%, 50.0%)');
    expect(input().value).toBe('#00FF00');
    fireEvent.change(input(), { target: { value: 'not a colour' } });
    expect(input().value).toBe('not a colour');
    expect(onChange).toHaveBeenLastCalledWith('hsl(120.0, 100.0%, 50.0%)');
  });

  it('picks a preset and marks it chosen', () => {
    const onChange = vi.fn();
    render(<ColorPicker color='#000000' onChange={onChange} />);
    open(/#000000/);
    const presets = screen.getAllByRole('button').filter((b) => b.style.backgroundColor !== '');
    fireEvent.click(presets[5]);
    expect(input().value).toBe('#007AFF');
    expect(presets[5].querySelector('svg.lucide-check')).not.toBeNull();
  });

  it('changes hue from the slider and saturation/lightness from the field', () => {
    const onChange = vi.fn();
    render(<ColorPicker color='hsl(0, 50%, 50%)' onChange={onChange} />);
    open(/hsl\(0, 50%, 50%\)/);
    fireEvent.change(screen.getByRole('slider'), { target: { value: '200' } });
    expect(onChange).toHaveBeenLastCalledWith('hsl(200.0, 50.0%, 50.0%)');
    const field = document.querySelector('.cursor-crosshair') as HTMLElement;
    vi.spyOn(field, 'getBoundingClientRect').mockReturnValue({ left: 0, top: 0, width: 200, height: 100 } as DOMRect);
    fireEvent.click(field, { clientX: 150, clientY: 25 });
    expect(onChange).toHaveBeenLastCalledWith('hsl(200.0, 75.0%, 75.0%)');
  });
});
