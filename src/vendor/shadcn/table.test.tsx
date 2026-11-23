// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from './table';

describe('shadcn/Table (vendored, unmodified)', () => {
  it('renders a captioned table with header and body cells', () => {
    render(
      <Table>
        <TableCaption>Invoices</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Id</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>INV001</TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    );
    const table = screen.getByRole('table', { name: 'Invoices' });
    expect(table).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: 'Id' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: 'INV001' })).toBeInTheDocument();
  });

  it('wraps the table in a scroll container', () => {
    const { container } = render(<Table />);
    expect(container.firstElementChild).toHaveClass('overflow-auto');
  });
});
