import {ArrowUpRight} from 'lucide-react';
import {BarbershopConfig} from '../config/types';
import {Reveal} from './Reveal';
import {SafeImage} from './SafeImage';

interface TeamSectionProps {
  config: BarbershopConfig;
}

export function TeamSection({config}: TeamSectionProps) {
  const {teamSection} = config;
  const hasMembers = teamSection.members.length > 0;

  return (
    <section
      id="equipe"
      className="bg-concrete text-ink py-20 sm:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-medium tracking-[0.06em] uppercase text-ink-muted">
              {teamSection.kicker}
            </p>
            <h2 className="font-display font-extrabold uppercase text-ink tracking-[-0.01em] leading-[0.92] text-[clamp(2.5rem,5vw,4.25rem)] text-balance">
              {teamSection.heading}
            </h2>
          </div>

          <div className="lg:col-span-7 lg:pl-8 space-y-6">
            <p className="text-[16px] leading-[1.7] text-ink/85 max-w-[58ch]">
              {teamSection.description}
            </p>

            {hasMembers ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
                {teamSection.members.map((member) => (
                  <article key={member.id} className="space-y-4">
                    {member.photo && (
                      <div className="aspect-[3/4] overflow-hidden bg-obsidian">
                        <SafeImage
                          src={member.photo.src}
                          alt={member.photo.alt}
                          objectPosition={member.photo.objectPosition || 'center top'}
                          className="w-full h-full"
                        />
                      </div>
                    )}
                    <div className="border-t hairline-light pt-3 space-y-1">
                      <h3 className="font-display text-2xl font-bold uppercase text-ink">
                        {member.name}
                      </h3>
                      <p className="text-xs font-medium text-ink-muted">{member.role}</p>
                      <p className="text-sm text-ink/80 leading-relaxed pt-1">{member.bio}</p>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="border-t border-b hairline-light py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="space-y-1 max-w-md">
                  <p className="text-sm font-semibold text-ink">
                    Perfis oficiais em atualização
                  </p>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {teamSection.pendingNote}
                  </p>
                </div>

                <a
                  href={config.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink border-b border-ink/40 hover:border-ink pb-1 whitespace-nowrap shrink-0"
                >
                  <span>Conhecer no Instagram</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                </a>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
