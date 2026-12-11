import { hero } from '../content/hero';
import { computedStats } from '../content/facts';
import { Button } from '../components/Button';
import { PortraitGlow } from '../components/PortraitGlow';

export function Hero() {
  return (
    <section
      id="hero"
      className="relative mx-auto max-w-6xl px-6 pb-12 pt-10 md:px-10 md:pb-20 md:pt-16"
    >
      <div
        className="glow-hero-ambient pointer-events-none absolute -right-12 bottom-0 h-80 w-80 rounded-full opacity-70"
        aria-hidden="true"
      />

      <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-6">
          <h1 className="text-ink">
            <span className="block text-[clamp(1.65rem,3.4vw,2.5rem)] font-light leading-[1.2] tracking-[-0.015em]">
              {hero.greeting}
            </span>
            <span className="mt-1 block text-[clamp(2.2rem,4.8vw,3.45rem)] font-extrabold italic leading-[1.08] tracking-[-0.025em]">
              {hero.emphasis}
            </span>
          </h1>

          <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-muted sm:text-lg">
            {hero.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button variant="primary" href={hero.primaryCta.href}>
              {hero.primaryCta.label}
            </Button>
            <Button variant="secondary" href={hero.secondaryCta.href}>
              {hero.secondaryCta.label}
            </Button>
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-6">
          <PortraitGlow photoId={hero.photoId} stats={computedStats} />
        </div>
      </div>
    </section>
  );
}
