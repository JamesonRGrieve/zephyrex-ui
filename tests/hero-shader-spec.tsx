// SPDX-License-Identifier: AGPL-3.0-or-later
// Shared behaviour spec for Cult UI's five shader heroes (HeroColorPanels, HeroDithering,
// HeroHeatmap, HeroLiquidMetal, HeroStaticRadialGradient). Upstream builds all five from
// one template: a context root, heading, description, CTA, badges, and a desktop and a
// mobile Paper shader. Each vendored copy runs this spec with its own names and defaults;
// its test file mocks @paper-design/shaders-react with tests/paper-shaders-mock.
import { fireEvent, render, screen, within } from '@testing-library/react';
import { type ComponentType, createRef, type ReactNode, type Ref } from 'react';
import { afterEach, describe, expect, it, type Mock, vi } from 'vitest';

interface HeroShaderSpec {
  /** Storybook-style title, e.g. `Cult UI/HeroDithering`. */
  title: string;
  /** The export prefix, e.g. `HeroDithering` (`HeroDitheringRoot`, `useHeroDithering`, …). */
  name: string;
  /** The data-slot prefix, e.g. `hero-dithering`. */
  slot: string;
  /** The vendored module. */
  mod: object;
  /** The mocked shader component the hero renders (from tests/paper-shaders-mock). */
  shader: object;
  /** The default CTA label, exactly as upstream writes it. */
  ctaLabel: string;
  /** The desktop shader's default settings. */
  desktopDefaults: Record<string, unknown>;
  /** The mobile shader's default settings, less its style. */
  mobileDefaults: Record<string, unknown>;
  /** Shader settings the root also takes directly (Heatmap and LiquidMetal only). */
  rootOverrides?: Record<string, unknown>;
}

type PartProps = Record<string, unknown> & { children?: ReactNode; ref?: Ref<HTMLElement> };

const MOBILE_STYLE = { height: '100%', width: '100%' };

export function describeHeroShader(spec: HeroShaderSpec): void {
  const { name, slot } = spec;
  const named = spec.mod as Record<string, unknown>;
  const part = (suffix: string) => named[`${name}${suffix}`] as ComponentType<PartProps>;
  const Hero = part('');
  const Root = part('Root');
  const Heading = part('Heading');
  const Description = part('Description');
  const Actions = part('Actions');
  const Badges = part('Badges');
  const Visual = part('Visual');
  const MobileVisual = part('MobileVisual');
  const useHero = named[`use${name}`] as () => Record<string, unknown>;
  const shader = spec.shader as Mock;

  const slotted = (container: HTMLElement, suffix: string) =>
    container.querySelector(`[data-slot="${slot}-${suffix}"]`) as HTMLElement | null;
  /** Props of each shader render since the last clear: the desktop shader renders before the mobile one. */
  const shaderCalls = () => shader.mock.calls.map((call) => call[0] as Record<string, unknown>);

  describe(`${spec.title} (vendored, unmodified)`, () => {
    afterEach(() => {
      shader.mockClear();
      vi.restoreAllMocks();
    });

    it('renders the whole hero: a screen-reader title, the heading, description, CTA, badges and both shaders', () => {
      const { container } = render(<Hero className='hero' />);
      const section = container.querySelector('section') as HTMLElement;
      expect(section).toHaveAttribute('data-slot', `${slot}-root`);
      expect(section).toHaveClass('hero');

      const h1 = screen.getByRole('heading', { level: 1 });
      expect(h1).toHaveTextContent('AI SDK Agents');
      expect(h1).toHaveClass('sr-only');
      const h2 = screen.getByRole('heading', { level: 2 });
      expect(h2).toHaveTextContent(/AI SDK Agents\s*Copy and Paste/);
      expect(slotted(container, 'description')).toHaveTextContent(/Full-stack vercel ai sdk patterns/);

      const cta = screen.getByRole('link', { name: spec.ctaLabel.trim() });
      expect(cta).toHaveAttribute('href', 'https://aisdkagents.com');
      expect(cta).toHaveAttribute('target', '_blank');
      expect(cta).toHaveAttribute('rel', 'noopener noreferrer');

      const badges = container.querySelectorAll(`[data-slot="${slot}-badge"]`);
      // A default badge is an icon (an svg whose <title> repeats the name), the name, then the version.
      const badgeText = (badge: Element) => [...badge.querySelectorAll('span')].map((span) => span.textContent);
      expect([...badges].map(badgeText)).toEqual([
        ['Next.js', 'v16'],
        ['AI SDK', 'v6'],
      ]);
      for (const badge of badges) {
        expect(badge.querySelector('svg')).not.toBeNull();
      }

      const desktop = slotted(container, 'desktop') as HTMLElement;
      expect(slotted(container, 'visual')).toContainElement(desktop);
      expect(desktop.querySelector('[data-shader]')).not.toBeNull();
      const mobile = slotted(container, 'mobile') as HTMLElement;
      expect(mobile).toHaveClass('pointer-events-none');
      expect(mobile.querySelector('[data-shader]')).not.toBeNull();
    });

    it('gives each shader its defaults, with the overrides on top and the mobile style merged', () => {
      render(
        <Hero
          desktopShaderProps={{ colorBack: '#123456' }}
          mobileShaderProps={{ colorBack: '#654321', style: { opacity: 0.5 } }}
        />,
      );
      const [desktop, mobile] = shaderCalls();
      expect(desktop).toMatchObject({ ...spec.desktopDefaults, colorBack: '#123456' });
      expect(mobile).toMatchObject({ ...spec.mobileDefaults, colorBack: '#654321' });
      expect(mobile?.style).toEqual({ ...MOBILE_STYLE, opacity: 0.5 });
    });

    it('takes a CTA override, wraps it in a custom render, or leaves it out', () => {
      const onClick = vi.fn((event: Event) => event.preventDefault());
      const first = render(<Hero ctaProps={{ label: 'Start now', href: '/start', onClick }} />);
      const cta = screen.getByRole('link', { name: 'Start now' });
      expect(cta).toHaveAttribute('href', '/start');
      expect(cta).toHaveAttribute('target', '_blank');
      fireEvent.click(cta);
      expect(onClick).toHaveBeenCalledTimes(1);
      first.unmount();

      const second = render(<Hero renderCta={(cta: ReactNode) => <div data-testid='cta-frame'>{cta}</div>} />);
      expect(within(screen.getByTestId('cta-frame')).getByRole('link')).toHaveAttribute('href', 'https://aisdkagents.com');
      second.unmount();

      const { container } = render(<Hero showCta={false} />);
      expect(slotted(container, 'cta-wrap')).toBeNull();
      expect(screen.queryByRole('link')).toBeNull();
    });

    it('lists its own tech stack, renders each badge through a custom render, or hides them', () => {
      const renderBadge = vi.fn((tech: { name: string }, index: number, badge: ReactNode) => (
        <span data-testid={`badge-${index}`}>{badge}</span>
      ));
      const first = render(
        <Hero techStack={[{ name: 'Vitest', version: '4' }, { name: 'Storybook' }]} renderBadge={renderBadge} />,
      );
      expect(screen.getByTestId('badge-0')).toHaveTextContent('Vitest4');
      expect(screen.getByTestId('badge-0').querySelector('svg')).toBeNull();
      expect(screen.getByTestId('badge-1')).toHaveTextContent('Storybook');
      expect(renderBadge.mock.calls.map((call) => [call[0].name, call[1]])).toEqual([
        ['Vitest', 0],
        ['Storybook', 1],
      ]);
      first.unmount();

      const { container } = render(<Hero showBadges={false} />);
      expect(slotted(container, 'badges')).toBeNull();
      expect(slotted(container, 'badges-wrap')).not.toBeNull();
    });

    it('composes from its parts, each taking its own props over the root context', () => {
      const { container } = render(
        <Root srTitle='Composed' title='Root title' subtitle='Root subtitle' description='Root description'>
          <Heading title='Part title' headingClassName='part-heading' />
          <Description description='Part description' />
          <Actions ctaProps={{ label: 'Part CTA' }} />
          <Badges techStack={[{ name: 'Only' }]} />
          <Visual desktopClassName='part-desktop' desktopShaderProps={{ colorBack: '#abcdef' }} />
          <MobileVisual mobileShaderProps={{ style: { opacity: 0.2 } }} />
        </Root>,
      );
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Composed');
      const h2 = screen.getByRole('heading', { level: 2 });
      expect(h2).toHaveTextContent(/Part title\s*Root subtitle/);
      expect(h2).toHaveClass('part-heading');
      expect(slotted(container, 'description')).toHaveTextContent('Part description');
      expect(screen.getByRole('link', { name: 'Part CTA' })).toHaveAttribute('href', 'https://aisdkagents.com');
      expect(container.querySelectorAll(`[data-slot="${slot}-badge"]`)).toHaveLength(1);
      expect(slotted(container, 'desktop')).toHaveClass('part-desktop');
      const [desktop, mobile] = shaderCalls();
      expect(desktop).toMatchObject({ ...spec.desktopDefaults, colorBack: '#abcdef' });
      expect(mobile?.style).toEqual({ ...MOBILE_STYLE, opacity: 0.2 });
    });

    it('forwards its ref to the section and shares its settings through the hook', () => {
      const ref = createRef<HTMLElement>();
      let seen: Record<string, unknown> = {};
      function Probe() {
        seen = useHero();
        return null;
      }
      render(
        <Root ref={ref} srTitle='Hooked' showCta={false}>
          <Probe />
        </Root>,
      );
      expect(ref.current?.tagName).toBe('SECTION');
      expect(seen).toMatchObject({ srTitle: 'Hooked', showCta: false, showBadges: true, subtitle: 'Copy and Paste' });
      expect(seen.techStack).toHaveLength(2);
      expect(seen.mergedDesktopShaderProps).toMatchObject(spec.desktopDefaults);
    });

    it('refuses a part used outside its root', () => {
      vi.spyOn(console, 'error').mockImplementation(() => undefined);
      expect(() => render(<Heading />)).toThrow(`${name} components must be used within ${name}Root`);
    });

    const { rootOverrides } = spec;
    if (rootOverrides) {
      it('takes shader settings at the root, under each shader’s own overrides', () => {
        render(<Hero {...rootOverrides} desktopShaderProps={{ colorBack: '#0000ff' }} />);
        const [desktop, mobile] = shaderCalls();
        expect(desktop).toMatchObject({ ...spec.desktopDefaults, ...rootOverrides, colorBack: '#0000ff' });
        expect(mobile).toMatchObject({ ...spec.mobileDefaults, ...rootOverrides });
        expect(mobile?.style).toEqual(MOBILE_STYLE);
      });
    }
  });
}
