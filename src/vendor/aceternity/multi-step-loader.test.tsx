// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MultiStepLoader } from './multi-step-loader';


describe('Aceternity/MultiStepLoader (vendored, unmodified)', () => {
  it('lists its states while loading', () => {
    render(<MultiStepLoader loading loadingStates={[{ text: 'Step one' }, { text: 'Step two' }]} />);
    expect(screen.getByText('Step one')).toBeInTheDocument();
    expect(screen.getByText('Step two')).toBeInTheDocument();
  });

  it('renders nothing when not loading', () => {
    render(<MultiStepLoader loading={false} loadingStates={[{ text: 'Step one' }]} />);
    expect(screen.queryByText('Step one')).toBeNull();
  });
});
