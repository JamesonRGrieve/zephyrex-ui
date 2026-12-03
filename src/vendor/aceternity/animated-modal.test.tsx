// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, renderHook, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Modal, ModalBody, ModalContent, ModalFooter, ModalTrigger, useModal } from './animated-modal';

function renderModal() {
  return render(
    <Modal>
      <ModalTrigger>Open</ModalTrigger>
      <ModalBody>
        <ModalContent className='mc-x'>Modal text</ModalContent>
        <ModalFooter>Footer</ModalFooter>
      </ModalBody>
    </Modal>,
  );
}

describe('Aceternity/AnimatedModal (vendored, unmodified)', () => {
  it('opens from the trigger and locks body scroll', () => {
    renderModal();
    expect(screen.queryByText('Modal text')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Open' }));
    expect(screen.getByText('Modal text')).toHaveClass('mc-x');
    expect(screen.getByText('Footer')).toBeInTheDocument();
    expect(document.body.style.overflow).toBe('hidden');
  });

  it('closes on an outside click and restores body scroll', async () => {
    renderModal();
    fireEvent.click(screen.getByRole('button', { name: 'Open' }));
    fireEvent.mouseDown(document.body);
    await waitFor(() => expect(screen.queryByText('Modal text')).not.toBeInTheDocument());
    expect(document.body.style.overflow).toBe('auto');
  });

  it('useModal throws outside a provider', () => {
    expect(() => renderHook(() => useModal())).toThrow('useModal must be used within a ModalProvider');
  });
});
