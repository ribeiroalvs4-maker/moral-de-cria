import {useMemo, useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {BarbershopConfig, ServiceItem} from '../config/types';
import {Reveal} from './Reveal';

interface ServicesSectionProps {
  config: BarbershopConfig;
  selectedIds: string[];
  onToggle: (id: string) => void;
  onContinue: () => void;
}

type CategoryFilter = 'todos' | ServiceItem['category'];

const CATEGORY_TABS: Array<{id: CategoryFilter; label: string}> = [
  {id: 'todos', label: 'Todos'},
  {id: 'cabelo', label: 'Cabelo'},
  {id: 'barba', label: 'Barba'},
  {id: 'combos', label: 'Combos'},
  {id: 'acabamentos', label: 'Acabamentos'},
];

export function ServicesSection({config, selectedIds, onToggle, onContinue}: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('todos');

  const chosen = config.services.filter((s) => selectedIds.includes(s.id));
  const money = (v: number) => v.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'});
  const allPriced = chosen.every((s) => typeof s.price === 'number');
  const total = chosen.reduce((sum, s) => sum + (s.price ?? 0), 0);

  const filteredServices = useMemo(() => {
    if (activeCategory === 'todos') return config.services;
    return config.services.filter((service) => service.category === activeCategory);
  }, [activeCategory, config.services]);

  return (
    <section
      id="servicos"
      className="price-zone text-bone py-20 sm:py-28 lg:py-36 scroll-mt-16"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b hairline-dark">
          <div className="space-y-4 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.06em] uppercase text-sand">
              Serviços
            </p>
            <h2 className="font-display font-extrabold uppercase text-bone tracking-[-0.01em] leading-[0.9] text-[clamp(2.75rem,6vw,5rem)] text-balance">
              Corte, barba e acabamento com precisão.
            </h2>
          </div>

          <p className="text-sm leading-relaxed text-ash max-w-[40ch]">
            {config.servicesNote}
          </p>
        </Reveal>

        {/* Filtro interativo por categoria */}
        <div
          role="tablist"
          aria-label="Filtrar serviços por categoria"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 py-7 border-b hairline-dark"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab.id)}
                className={`relative pb-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand ${
                  isActive
                    ? 'text-bone after:content-[""] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-sand'
                    : 'text-ash hover:text-bone'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5 pt-10">
          {filteredServices.map((service) => {
            const on = selectedIds.includes(service.id);
            return (
              <button
                key={service.id}
                type="button"
                aria-pressed={on}
                onClick={() => onToggle(service.id)}
                className={`ticket text-left flex flex-col gap-4 p-6 cursor-pointer transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-bone ${on ? 'bg-sand text-obsidian' : 'bg-concrete text-ink'}`}
              >
                <span className="font-display text-3xl font-extrabold uppercase leading-none">{service.name}</span>
                <span className="text-sm leading-relaxed opacity-80 grow">{service.description}</span>
                <span className="flex items-center justify-between border-t-2 border-dashed border-current/30 pt-4">
                  <strong className="font-display text-2xl">
                    {typeof service.price === 'number' ? money(service.price) : service.priceLabel || 'Sob consulta'}
                  </strong>
                  <span className="text-sm font-semibold">{on ? '✓ Selecionado' : '+ Selecionar'}</span>
                </span>
              </button>
            );
          })}
        </div>

        {chosen.length > 0 && (
          <div aria-live="polite" className="sticky bottom-3 z-30 mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-basalt border border-sand p-5 shadow-[0_0_40px_rgba(196,167,247,.25)]">
            <div>
              <p className="text-sm text-ash">{chosen.map((s) => s.name).join(' + ')}</p>
              <p className="font-display text-3xl font-bold text-sand">
                {allPriced ? `Total: ${money(total)}` : 'Total: sob consulta'}
              </p>
            </div>
            <button type="button" onClick={onContinue} className="bg-sand text-obsidian font-semibold px-7 min-h-[48px] cursor-pointer">
              Continuar agendamento
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
