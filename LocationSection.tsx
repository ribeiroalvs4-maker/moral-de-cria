import {useState} from 'react';
import {ArrowUpRight, MapPin, MessageCircle} from 'lucide-react';
import {BarbershopConfig, UnitLocation} from '../config/types';
import {buildMapsUrl, buildWhatsAppUrl} from '../utils/booking';
import {Reveal} from './Reveal';

interface LocationSectionProps {
  config: BarbershopConfig;
  onOpenBookingWithUnit: (unit: UnitLocation) => void;
}

export function LocationSection({config, onOpenBookingWithUnit}: LocationSectionProps) {
  const [activeUnitId, setActiveUnitId] = useState(config.units[0]?.id ?? '');
  const activeUnit =
    config.units.find((unit) => unit.id === activeUnitId) || config.units[0];

  if (!activeUnit) return null;

  const mapsUrl = buildMapsUrl(activeUnit);
  const whatsappUrl = buildWhatsAppUrl({
    brandName: config.name,
    unit: activeUnit,
  });

  return (
    <section
      id="contato"
      className="bg-obsidian text-bone py-20 sm:py-28 lg:py-36 scroll-mt-16 border-t hairline-dark"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b hairline-dark">
          <div className="space-y-4 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.06em] uppercase text-sand">
              Localização e contato
            </p>
            <h2 className="font-display font-extrabold uppercase text-bone tracking-[-0.01em] leading-[0.9] text-[clamp(2.75rem,6vw,5rem)] text-balance">
              Venha com hora marcada.
            </h2>
          </div>

          {config.units.length > 1 && (
            <div
              role="tablist"
              aria-label="Selecionar unidade"
              className="flex items-center gap-6"
            >
              {config.units.map((unit) => {
                const isSelected = unit.id === activeUnit.id;
                return (
                  <button
                    key={unit.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setActiveUnitId(unit.id)}
                    className={`relative pb-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand ${
                      isSelected
                        ? 'text-bone after:content-[""] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-sand'
                        : 'text-ash hover:text-bone'
                    }`}
                  >
                    {unit.label}
                  </button>
                );
              })}
            </div>
          )}
        </Reveal>

        <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Endereço e contato */}
          <Reveal className="lg:col-span-6 space-y-10">
            <div className="space-y-3">
              <p className="font-mono text-xs text-sand uppercase tracking-[0.05em]">
                {activeUnit.label}
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase text-bone leading-tight">
                {activeUnit.neighborhood}
              </h3>
              <p className="text-base text-bone/85 leading-relaxed max-w-[46ch]">
                {activeUnit.address}
                {activeUnit.postalCode ? ` — ${activeUnit.postalCode}` : ''}
                <br />
                {activeUnit.city}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t hairline-dark">
              <div className="space-y-1 pt-4">
                <p className="text-xs text-ash">WhatsApp</p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm text-bone hover:text-sand transition-colors tabular-nums"
                >
                  {activeUnit.whatsappDisplay}
                </a>
              </div>

              <div className="space-y-1 pt-4">
                <p className="text-xs text-ash">Instagram</p>
                <a
                  href={config.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-bone hover:text-sand transition-colors"
                >
                  {config.instagramHandle}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onOpenBookingWithUnit(activeUnit)}
                className="inline-flex items-center justify-center gap-2 bg-bone text-obsidian text-sm font-semibold px-7 py-3.5 min-h-[48px] hover:bg-sand transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.9} />
                <span>Agendar horário</span>
              </button>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-bone/25 text-bone text-sm font-medium px-6 py-3.5 min-h-[48px] hover:border-sand hover:text-sand transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand"
              >
                <MapPin className="w-4 h-4" strokeWidth={1.8} />
                <span>Ver localização</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.8} />
              </a>
            </div>

            {activeUnit.notes && (
              <p className="text-xs text-ash leading-relaxed max-w-[54ch]">
                Nota: {activeUnit.notes}
              </p>
            )}
          </Reveal>

          {/* Horários de funcionamento */}
          <Reveal delayMs={80} className="lg:col-span-6 lg:pl-8">
            <div className="bg-basalt border hairline-dark p-7 sm:p-10 space-y-6">
              <div className="flex items-baseline justify-between gap-4 border-b hairline-dark pb-4">
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-bone">
                  Horário de atendimento
                </h3>
                <span className="font-mono text-xs text-ash uppercase">
                  {activeUnit.label.replace('Unidade ', '')}
                </span>
              </div>

              <dl className="divide-y divide-[#F2F0EB]/10">
                {activeUnit.hours.map((row) => (
                  <div
                    key={row.days}
                    className="py-4 flex items-baseline justify-between gap-4"
                  >
                    <dt className="text-sm text-bone/85">{row.days}</dt>
                    <dd
                      className={`font-mono text-sm tabular-nums ${
                        row.closed ? 'text-ash' : 'text-bone'
                      }`}
                    >
                      {row.hours}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="pt-4 border-t hairline-dark text-xs text-ash leading-relaxed">
                Atendimento sujeito à disponibilidade da agenda. Confirme seu horário antes de sair de casa.
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
