// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ToolbarExpandable from './toolbar-expandable';

const Icon = ({ className }: { className?: string }) => <svg className={className} />;
const steps = [
  { id: 'a', title: 'Database', description: 'Provision Postgres.', icon: Icon, content: <p>Region</p> },
  { id: 'b', title: 'Keys', description: 'Create a key.', icon: <Icon />, content: <p>Scope</p> },
  { id: 'c', title: 'Deploy', description: 'Ship it.', icon: Icon, content: <p>Branch</p> },
];

const step = (name: string) => screen.getByRole('button', { name: new RegExp(name) });

describe('Cult UI/ToolbarExpandable (vendored, unmodified)', () => {
  let scrollIntoView: ReturnType<typeof vi.fn>;
  beforeEach(() => {
    scrollIntoView = vi.fn();
    Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', { configurable: true, value: scrollIntoView });
  });
  afterEach(() => vi.restoreAllMocks());

  it('renders a numbered step bar under an optional badge', () => {
    const { container, rerender } = render(<ToolbarExpandable steps={steps} badgeText='Setup' className='bar' />);
    expect(container.firstElementChild).toHaveClass('bar');
    expect(screen.getByText('Setup')).toBeInTheDocument();
    expect(screen.getAllByRole('button')).toHaveLength(3);
    expect(step('Keys')).toHaveTextContent('2Keys');
    expect(step('Keys')).toHaveAttribute('data-step-index', '1');
    rerender(<ToolbarExpandable steps={steps} />);
    expect(screen.queryByText('Setup')).toBeNull();
  });

  it('expands a step, switches steps, and collapses on a second click', async () => {
    render(<ToolbarExpandable steps={steps} />);
    fireEvent.click(step('Database'));
    expect(screen.getByRole('heading', { level: 4, name: 'Database' })).toBeInTheDocument();
    expect(screen.getByText('Provision Postgres.')).toBeInTheDocument();
    expect(screen.getByText('Region')).toBeInTheDocument();
    expect(step('Database')).toHaveClass('font-medium');
    fireEvent.click(step('Deploy'));
    expect(screen.getByRole('heading', { level: 4, name: 'Deploy' })).toBeInTheDocument();
    expect(screen.getByText('Branch')).toBeInTheDocument();
    await waitFor(() => expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth', block: 'nearest', inline: 'center' }));
    fireEvent.click(step('Deploy'));
    await waitFor(() => expect(screen.queryByText('Branch')).toBeNull());
    expect(step('Deploy')).not.toHaveClass('font-medium');
  });

  it('collapses on a mousedown outside the toolbar', async () => {
    render(
      <>
        <p>outside</p>
        <ToolbarExpandable steps={steps} />
      </>,
    );
    fireEvent.click(step('Keys'));
    fireEvent.mouseDown(screen.getByText('Scope'));
    expect(screen.getByText('Scope')).toBeInTheDocument();
    fireEvent.mouseDown(screen.getByText('outside'));
    await waitFor(() => expect(screen.queryByText('Scope')).toBeNull());
  });

  it('reports changes to a controlled owner', () => {
    const onExpandedChange = vi.fn();
    const onActiveStepChange = vi.fn();
    const { rerender } = render(
      <ToolbarExpandable steps={steps} expanded={false} activeStep={null} onExpandedChange={onExpandedChange} onActiveStepChange={onActiveStepChange} />,
    );
    fireEvent.click(step('Keys'));
    expect(onActiveStepChange).toHaveBeenCalledWith('b');
    expect(onExpandedChange).toHaveBeenCalledWith(true);
    expect(screen.queryByText('Create a key.')).toBeNull();
    rerender(<ToolbarExpandable steps={steps} expanded activeStep='b' onExpandedChange={onExpandedChange} onActiveStepChange={onActiveStepChange} />);
    expect(screen.getByText('Create a key.')).toBeInTheDocument();
    fireEvent.click(step('Keys'));
    expect(onExpandedChange).toHaveBeenLastCalledWith(false);
    expect(onActiveStepChange).toHaveBeenLastCalledWith(null);
  });
});
