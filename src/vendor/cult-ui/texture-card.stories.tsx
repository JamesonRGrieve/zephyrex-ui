// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI TextureCard (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import {
  TextureCard,
  TextureCardContent,
  TextureCardDescription,
  TextureCardFooter,
  TextureCardHeader,
  TextureCardStyled,
  TextureCardTitle,
  TextureSeparator,
} from './texture-card';

const body = (
  <>
    <TextureCardHeader>
      <TextureCardTitle>Invite your team</TextureCardTitle>
      <TextureCardDescription>Members can edit every project.</TextureCardDescription>
    </TextureCardHeader>
    <TextureSeparator />
    <TextureCardContent>Three seats left on this plan.</TextureCardContent>
    <TextureSeparator />
    <TextureCardFooter>
      <button type='button' className='rounded border px-3 py-1'>
        Invite
      </button>
    </TextureCardFooter>
  </>
);

const meta: Meta<typeof TextureCard> = {
  title: 'Cult UI/TextureCard',
  component: TextureCard,
  tags: ['autodocs'],
  args: { className: 'w-80' },
};
export default meta;
type Story = StoryObj<typeof TextureCard>;

export const Default: Story = { render: (args) => <TextureCard {...args}>{body}</TextureCard> };
export const Styled: Story = { render: (args) => <TextureCardStyled {...args}>{body}</TextureCardStyled> };
