// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI BentoGrid / BentoCard (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { BellIcon, CalendarIcon, FileTextIcon, GlobeIcon } from 'lucide-react';
import { BentoCard, BentoGrid } from './bento-grid';

const meta: Meta<typeof BentoGrid> = {
  title: 'Magic UI/BentoGrid',
  component: BentoGrid,
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<typeof BentoGrid>;

const features = [
  {
    Icon: FileTextIcon,
    name: 'Save your files',
    description: 'We automatically save your files as you type.',
    href: '#files',
    cta: 'Learn more',
    className: 'col-span-3 lg:col-span-1',
    background: <div className='absolute inset-0 bg-muted/40' />,
  },
  {
    Icon: BellIcon,
    name: 'Notifications',
    description: 'Get notified when something happens.',
    href: '#notify',
    cta: 'Learn more',
    className: 'col-span-3 lg:col-span-2',
    background: <div className='absolute inset-0 bg-muted/40' />,
  },
  {
    Icon: GlobeIcon,
    name: 'Multilingual',
    description: 'Supports 100+ languages and counting.',
    href: '#i18n',
    cta: 'Learn more',
    className: 'col-span-3 lg:col-span-2',
    background: <div className='absolute inset-0 bg-muted/40' />,
  },
  {
    Icon: CalendarIcon,
    name: 'Calendar',
    description: 'Use the calendar to plan your work.',
    href: '#calendar',
    cta: 'Learn more',
    className: 'col-span-3 lg:col-span-1',
    background: <div className='absolute inset-0 bg-muted/40' />,
  },
];

export const Grid: Story = {
  render: () => (
    <BentoGrid>
      {features.map((f) => (
        <BentoCard key={f.name} {...f} />
      ))}
    </BentoGrid>
  ),
};

export const SingleCard: Story = {
  render: () => (
    <BentoGrid>
      <BentoCard {...features[0]} className='col-span-3' />
    </BentoGrid>
  ),
};
