// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Animated Modal (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from 'storybook/test';
import { Modal, ModalBody, ModalContent, ModalFooter, ModalTrigger } from './animated-modal';

const meta: Meta<typeof Modal> = { title: 'Aceternity/AnimatedModal', component: Modal, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof Modal>;

export const Default: Story = {
  render: () => (
    <Modal>
      <ModalTrigger className='bg-black text-white dark:bg-white dark:text-black'>Book your flight</ModalTrigger>
      <ModalBody>
        <ModalContent>
          <h4 className='text-lg font-bold'>Book your trip to Bali now!</h4>
        </ModalContent>
        <ModalFooter className='gap-4'>
          <button type='button' className='rounded-md border px-2 py-1 text-sm'>Cancel</button>
          <button type='button' className='rounded-md bg-black px-2 py-1 text-sm text-white'>Book now</button>
        </ModalFooter>
      </ModalBody>
    </Modal>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Book your flight' }));
    await expect(within(document.body).findByText('Book your trip to Bali now!')).resolves.toBeInTheDocument();
  },
};
