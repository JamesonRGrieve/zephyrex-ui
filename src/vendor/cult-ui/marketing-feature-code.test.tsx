// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { Zap } from 'lucide-react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { NetworkPolicyCodeBlock, NetworkPolicySection } from './marketing-feature-code';

describe('Cult UI/MarketingFeatureCode (vendored, unmodified)', () => {
  afterEach(() => vi.restoreAllMocks());

  it('renders the header, four default features and a highlighted snippet', () => {
    const { container } = render(<NetworkPolicySection />);
    expect(screen.getByRole('heading', { level: 2, name: 'Network Firewall with Credentials Brokering' })).toBeInTheDocument();
    expect(screen.getByText('Enterprise-grade security')).toBeInTheDocument();
    expect(container.querySelectorAll('[data-slot="network-policy-feature-item"]')).toHaveLength(4);
    expect(screen.getByText('Domain-based allowlists')).toBeInTheDocument();
    expect(container.querySelectorAll('[data-slot="network-policy-code-line"]').length).toBeGreaterThan(15);
    expect(screen.getByText('setNetworkPolicy')).toHaveAttribute('data-slot', 'network-policy-method');
    expect(screen.getByText("'allow-all'")).toHaveAttribute('data-slot', 'network-policy-string');
  });

  it('takes its own feature list', () => {
    const { container } = render(<NetworkPolicySection features={[{ icon: Zap, title: 'Fast:', description: 'very' }]} />);
    expect(container.querySelectorAll('[data-slot="network-policy-feature-item"]')).toHaveLength(1);
    expect(screen.getByText('Fast:')).toHaveAttribute('data-slot', 'network-policy-feature-title');
  });

  it('copies the whole snippet and confirms, then resets', async () => {
    const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined);
    render(<NetworkPolicySection />);
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Copy code snippet' }));
      await Promise.resolve();
    });
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("allowedDomains: ['api.openai.com', '*.vercel.app']"));
    expect(screen.getByRole('button', { name: 'Copied code snippet' })).toBeInTheDocument();
    await waitFor(() => expect(screen.getByRole('button', { name: 'Copy code snippet' })).toBeInTheDocument(), { timeout: 2500 });
  });

  it('stays idle without code or when the clipboard refuses', async () => {
    const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('denied'));
    const { unmount } = render(<NetworkPolicyCodeBlock>x</NetworkPolicyCodeBlock>);
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Copy code snippet' }));
      await Promise.resolve();
    });
    expect(writeText).not.toHaveBeenCalled();
    unmount();
    render(<NetworkPolicyCodeBlock codeToCopy='x'>x</NetworkPolicyCodeBlock>);
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Copy code snippet' }));
      await Promise.resolve();
    });
    expect(writeText).toHaveBeenCalledWith('x');
    expect(screen.getByRole('button', { name: 'Copy code snippet' })).toBeInTheDocument();
  });
});
