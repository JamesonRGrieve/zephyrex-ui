// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './card';

describe('shadcn/Card (vendored, unmodified)', () => {
  it('renders its children', () => {
    render(<Card>body</Card>);
    expect(screen.getByText('body')).toBeInTheDocument();
  });

  it('composes header/title/description/content/footer', () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Plan</CardTitle>
          <CardDescription>Monthly</CardDescription>
        </CardHeader>
        <CardContent>Details</CardContent>
        <CardFooter>Action</CardFooter>
      </Card>,
    );
    for (const text of ['Plan', 'Monthly', 'Details', 'Action']) {
      expect(screen.getByText(text)).toBeInTheDocument();
    }
  });
});
