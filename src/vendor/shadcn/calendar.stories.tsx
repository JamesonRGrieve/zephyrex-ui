// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored shadcn/ui Calendar (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Calendar } from './calendar';

const meta: Meta<typeof Calendar> = { title: 'shadcn/Calendar', component: Calendar, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof Calendar>;

const Single = () => {
  const [date, setDate] = useState<Date | undefined>(new Date(2026, 10, 23));
  return <Calendar mode='single' selected={date} onSelect={setDate} defaultMonth={new Date(2026, 10)} className='rounded-md border' />;
};

export const SingleDate: Story = { render: () => <Single /> };
export const Dropdowns: Story = {
  render: () => <Calendar mode='single' captionLayout='dropdown' defaultMonth={new Date(2026, 10)} className='rounded-md border' />,
};
