// SPDX-License-Identifier: AGPL-3.0-or-later
import { zodResolver } from '@hookform/resolvers/zod';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useForm } from 'react-hook-form';
import { describe, expect, it, vi } from 'vitest';
import { z } from 'zod';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from './form';

const SCHEMA = z.object({ name: z.string().min(2, 'Too short') });

const NameForm = ({ onValid }: { onValid: (v: { name: string }) => void }) => {
  const form = useForm<{ name: string }>({ resolver: zodResolver(SCHEMA), defaultValues: { name: '' } });
  return (
    <Form {...form}>
      <form
        onSubmit={(event) => {
          void form.handleSubmit(onValid)(event);
        }}
      >
        <FormField
          control={form.control}
          name='name'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <input {...field} />
              </FormControl>
              <FormDescription>Your name.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <button type='submit'>Save</button>
      </form>
    </Form>
  );
};

describe('shadcn/Form (vendored, unmodified)', () => {
  it('wires label and description to the control', () => {
    render(<NameForm onValid={vi.fn()} />);
    const input = screen.getByRole('textbox', { name: 'Name' });
    expect(input).toHaveAccessibleDescription('Your name.');
    expect(input).toHaveAttribute('aria-invalid', 'false');
  });

  it('shows the validation message and marks the control invalid', async () => {
    const onValid = vi.fn();
    render(<NameForm onValid={onValid} />);
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(await screen.findByText('Too short')).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
    expect(onValid).not.toHaveBeenCalled();
  });

  it('submits valid values', async () => {
    const onValid = vi.fn();
    render(<NameForm onValid={onValid} />);
    await userEvent.type(screen.getByRole('textbox'), 'Jordan');
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onValid.mock.calls[0]?.[0]).toEqual({ name: 'Jordan' });
  });
});
