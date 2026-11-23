// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CardStack } from './card-stack';
import { SAMPLE_PEOPLE } from './samples.fixture';

describe('Aceternity/CardStack (vendored, unmodified)', () => {
  it('stacks one card per item with its name and content', () => {
    render(<CardStack items={SAMPLE_PEOPLE.map((p) => ({ id: p.id, name: p.name, designation: p.designation, content: <p>{`about ${p.name}`}</p> }))} />);
    for (const p of SAMPLE_PEOPLE) {
      expect(screen.getByText(p.name)).toBeInTheDocument();
      expect(screen.getByText(`about ${p.name}`)).toBeInTheDocument();
    }
  });
});
