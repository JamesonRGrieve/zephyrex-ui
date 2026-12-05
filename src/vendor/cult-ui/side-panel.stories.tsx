// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI SidePanel (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { useState } from 'react';
import { SidePanel } from './side-panel';

function Demo({ initiallyOpen = false }: { initiallyOpen?: boolean }) {
  const [open, setOpen] = useState(initiallyOpen);
  return (
    <SidePanel
      panelOpen={open}
      handlePanelOpen={() => setOpen((o) => !o)}
      renderButton={(toggle) => (
        <button type='button' className='rounded-full bg-white px-3 py-1 text-black' onClick={toggle}>
          {open ? 'Close' : 'Open'}
        </button>
      )}
    >
      <div className='p-6 text-white'>Panel contents: settings, filters, anything.</div>
    </SidePanel>
  );
}

const meta: Meta<typeof SidePanel> = {
  title: 'Cult UI/SidePanel',
  component: SidePanel,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof SidePanel>;

export const Closed: Story = {
  render: () => <Demo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Open' }));
    await expect(await canvas.findByText(/Panel contents/)).toBeInTheDocument();
  },
};
export const Open: Story = { render: () => <Demo initiallyOpen /> };
