// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CreepyButton } from './creepy-button';

const pupils = (button: HTMLElement) => [...button.querySelectorAll<HTMLElement>('span[style*="translate"]')];

describe('Vengeance UI/CreepyButton (vendored, unmodified)', () => {
  it('is a labelled button that forwards clicks and native props', () => {
    const onClick = vi.fn();
    render(
      <CreepyButton onClick={onClick} type='submit' className='text-lg' coverClassName='bg-rose-500'>
        Boo
      </CreepyButton>,
    );
    const button = screen.getByRole('button', { name: /Boo/ });
    expect(button).toHaveAttribute('type', 'submit');
    expect(button).toHaveClass('text-lg');
    // the label is drawn twice: the swinging cover and an invisible sizer
    expect(screen.getAllByText('Boo')).toHaveLength(2);
    expect(screen.getAllByText('Boo')[0]).toHaveClass('bg-rose-500');
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('has two eyes whose pupils start centred', () => {
    render(<CreepyButton>Boo</CreepyButton>);
    const eyes = pupils(screen.getByRole('button'));
    expect(eyes).toHaveLength(2);
    for (const pupil of eyes) expect(pupil.style.transform).toBe('translate(calc(-50% + 0%), calc(-50% + 0%))');
  });

  it('turns the pupils toward the pointer and recentres them when it leaves', () => {
    render(<CreepyButton>Boo</CreepyButton>);
    const button = screen.getByRole('button');
    // happy-dom lays the eyes out at the origin; a pointer 180px to the right is full right
    fireEvent.mouseMove(button, { clientX: 180, clientY: 0 });
    for (const pupil of pupils(button)) expect(pupil.style.transform).toMatch(/^translate\(calc\(-50% \+ 50%\), /);
    fireEvent.mouseLeave(button);
    for (const pupil of pupils(button)) expect(pupil.style.transform).toBe('translate(calc(-50% + 0%), calc(-50% + 0%))');
  });

  it('follows a touch too', () => {
    render(<CreepyButton>Boo</CreepyButton>);
    const button = screen.getByRole('button');
    fireEvent.touchMove(button, { touches: [{ clientX: -180, clientY: 0 }] });
    for (const pupil of pupils(button)) expect(pupil.style.transform).toMatch(/^translate\(calc\(-50% \+ -50%\), /);
  });
});
