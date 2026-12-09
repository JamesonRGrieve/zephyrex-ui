// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI FamilyDrawer (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import {
  FamilyDrawerAnimatedContent,
  FamilyDrawerAnimatedWrapper,
  FamilyDrawerButton,
  FamilyDrawerClose,
  FamilyDrawerContent,
  FamilyDrawerHeader,
  FamilyDrawerOverlay,
  FamilyDrawerPortal,
  FamilyDrawerRoot,
  FamilyDrawerSecondaryButton,
  FamilyDrawerTrigger,
  FamilyDrawerViewContent,
  useFamilyDrawer,
  type ViewsRegistry,
} from './family-drawer';

function DefaultView() {
  const { setView } = useFamilyDrawer();
  return (
    <>
      <FamilyDrawerHeader icon={<span aria-hidden>⚙️</span>} title='Options' description='Manage this wallet.' />
      <div className='mt-6 grid gap-3'>
        <FamilyDrawerButton onClick={() => setView('key')}>View private key</FamilyDrawerButton>
        <FamilyDrawerButton onClick={() => setView('remove')}>Remove wallet</FamilyDrawerButton>
      </div>
    </>
  );
}

function KeyView() {
  const { setView } = useFamilyDrawer();
  return (
    <>
      <FamilyDrawerHeader icon={<span aria-hidden>🔑</span>} title='Private key' description='Never share it with anyone.' />
      <FamilyDrawerSecondaryButton className='mt-6 bg-muted' onClick={() => setView('default')}>
        Back
      </FamilyDrawerSecondaryButton>
    </>
  );
}

function RemoveView() {
  const { setView } = useFamilyDrawer();
  return (
    <>
      <FamilyDrawerHeader icon={<span aria-hidden>⚠️</span>} title='Are you sure?' description='You can restore it later from your recovery phrase.' />
      <div className='mt-6 flex gap-3'>
        <FamilyDrawerSecondaryButton className='bg-muted' onClick={() => setView('default')}>
          Cancel
        </FamilyDrawerSecondaryButton>
        <FamilyDrawerSecondaryButton className='bg-destructive text-white' onClick={() => setView('default')}>
          Remove
        </FamilyDrawerSecondaryButton>
      </div>
    </>
  );
}

const views: ViewsRegistry = { default: DefaultView, key: KeyView, remove: RemoveView };

const meta: Meta<typeof FamilyDrawerRoot> = {
  title: 'Cult UI/FamilyDrawer',
  component: FamilyDrawerRoot,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof FamilyDrawerRoot>;

export const MultiView: Story = {
  render: () => (
    <FamilyDrawerRoot views={views}>
      <FamilyDrawerTrigger>Wallet options</FamilyDrawerTrigger>
      <FamilyDrawerPortal>
        <FamilyDrawerOverlay />
        <FamilyDrawerContent>
          <FamilyDrawerClose />
          <FamilyDrawerAnimatedWrapper>
            <FamilyDrawerAnimatedContent>
              <FamilyDrawerViewContent />
            </FamilyDrawerAnimatedContent>
          </FamilyDrawerAnimatedWrapper>
        </FamilyDrawerContent>
      </FamilyDrawerPortal>
    </FamilyDrawerRoot>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Wallet options' }));
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(await body.findByRole('button', { name: 'Remove wallet' }));
    await expect(await body.findByText('Are you sure?')).toBeInTheDocument();
  },
};
