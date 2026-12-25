import {ArrowUpRight} from 'lucide-react';
import {BarbershopConfig, MediaAsset} from '../config/types';
import {Reveal} from './Reveal';
import {SafeImage} from './SafeImage';

interface AboutSectionProps {
  config: BarbershopConfig;
  portraitMedia: MediaAsset;
  onOpenBooking: () => void;
}

export function AboutSection({
  config,
  portraitMedia,
  onOpenBooking,
}: AboutSectionProps) {
  return (
    <section
      id="sobre"
      className="bg-concrete text-ink py-20 sm:py-28 lg:py-36 scroll-mt-16"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Fotografia editorial esquerda */}
          <Reveal className="lg:col-span-5 flex flex-col">
            <div className="relative overflow-hidden bg-obsidian aspect-[3/4] lg:aspect-auto lg:flex-1 lg:min-h-[580px]">
              <SafeImage
                src={portraitMedia.src}
                alt={portraitMedia.alt}
                objectPosition={portraitMedia.objectPosition}
                className="w-full h-full transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
            <p className="mt-3 text-xs text-ink-muted">
              Direção editorial de referência — pronta para substituição por fotografias reais da equipe.
            </p>
          </Reveal>

          {/* Texto editorial e pilares direita */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-12">
            <Reveal delayMs={80} className="space-y-6 max-w-2xl">
              <p className="text-xs font-medium tracking-[0.06em] uppercase text-ink-muted">
                {config.about.kicker}
              </p>

              <h2 className="font-display font-extrabold uppercase text-ink tracking-[-0.01em] leading-[0.92] text-[clamp(2.75rem,6vw,5rem)] text-balance">
                {config.about.heading}
              </h2>

              <div className="space-y-4 pt-2 text-[16px] leading-[1.7] text-ink/85 max-w-[60ch]">
                {config.about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delayMs={140} className="space-y-8">
              <div className="border-t hairline-light divide-y divide-[#101012]/14">
                {config.about.pillars.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                  >
                    <span className="sm:col-span-1 font-mono text-xs text-ink-muted tabular-nums">
                      {pillar.index}.
                    </span>
                    <h3 className="sm:col-span-4 text-base font-semibold text-ink">
                      {pillar.title}
                    </h3>
                    <p className="sm:col-span-7 text-sm leading-relaxed text-ink-muted">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="inline-flex items-center gap-2 bg-ink text-bone text-sm font-semibold px-6 py-3.5 min-h-[46px] hover:bg-ink/85 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-concrete"
                >
                  <span>Agendar horário</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.9} />
                </button>

                <a
                  href={config.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-ink border-b border-ink/35 hover:border-ink pb-1 transition-colors whitespace-nowrap"
                >
                  Acompanhar no Instagram
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
