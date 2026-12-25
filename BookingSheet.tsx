import {useEffect, useMemo, useState} from 'react';
import {ArrowUpRight, MessageCircle, X} from 'lucide-react';
import {BarbershopConfig, ServiceItem, UnitLocation} from '../config/types';
import {buildWhatsAppUrl} from '../utils/booking';

interface BookingSheetProps {
  open: boolean;
  config: BarbershopConfig;
  initialUnit?: UnitLocation;
  selectedIds: string[];
  onToggle: (id: string) => void;
  onClose: () => void;
}

const DAY_OPTIONS = ['Hoje', 'Amanhã', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const PERIOD_OPTIONS = ['Manhã', 'Tarde', 'Noite'];

export function BookingSheet({
  open,
  config,
  initialUnit,
  selectedIds,
  onToggle,
  onClose,
}: BookingSheetProps) {
  const [unitId, setUnitId] = useState<string>(initialUnit?.id || config.units[0]?.id || '');
  const [clientName, setClientName] = useState('');
  const [preferredDay, setPreferredDay] = useState<string>('Amanhã');
  const [preferredPeriod, setPreferredPeriod] = useState<string>('Tarde');

  useEffect(() => {
    if (open) {
      if (initialUnit) setUnitId(initialUnit.id);
    }
  }, [open, initialUnit]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  const selectedUnit = useMemo(
    () => config.units.find((u) => u.id === unitId) || config.units[0],
    [config.units, unitId],
  );
  const fallbackId = config.services[0]?.id;
  const chosen = config.services.filter((s) =>
    selectedIds.length ? selectedIds.includes(s.id) : s.id === fallbackId,
  );
  const selectedService = chosen.length
    ? {...chosen[0], name: chosen.map((s) => s.name).join(' + ')}
    : undefined;
  const toggle = (id: string) => {
    if (!selectedIds.length && fallbackId) {
      if (id === fallbackId) return;
      onToggle(fallbackId);
    }
    onToggle(id);
  };

  const whatsappUrl = useMemo(
    () =>
      buildWhatsAppUrl({
        brandName: config.name,
        unit: selectedUnit,
        service: selectedService,
        preferredDay,
        preferredPeriod,
        clientName,
      }),
    [config.name, selectedUnit, selectedService, preferredDay, preferredPeriod, clientName],
  );

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-sheet-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-obsidian/75 backdrop-blur-sm flex justify-end"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-basalt border-l hairline-dark h-full flex flex-col justify-between overflow-y-auto"
      >
        <div>
          <div className="px-6 py-5 border-b hairline-dark flex items-center justify-between gap-4">
            <div>
              <p className="text-xs text-sand font-medium tracking-[0.04em] uppercase">
                Agendamento
              </p>
              <h2
                id="booking-sheet-title"
                className="font-display text-3xl font-bold uppercase text-bone leading-none mt-1"
              >
                {config.name}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar painel de agendamento"
              className="inline-flex items-center justify-center w-10 h-10 text-bone hover:text-sand transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand"
            >
              <X className="w-5 h-5" strokeWidth={1.75} />
            </button>
          </div>

          <div className="p-6 space-y-6">
            <p className="text-sm text-ash leading-relaxed">
              Preencha suas preferências para abrir uma conversa direta com a equipe no WhatsApp. Não é um agendamento automático — a confirmação é feita pela própria barbearia.
            </p>

            {/* Unidade */}
            {config.units.length > 0 && (
              <fieldset className="space-y-2.5">
                <legend className="text-xs font-medium text-bone/90">Unidade</legend>
                <div className="grid grid-cols-1 gap-2">
                  {config.units.map((unit) => {
                    const active = unit.id === unitId;
                    return (
                      <button
                        key={unit.id}
                        type="button"
                        onClick={() => setUnitId(unit.id)}
                        className={`text-left px-4 py-3 border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand ${
                          active
                            ? 'border-sand bg-obsidian text-bone'
                            : 'border-bone/15 text-ash hover:border-bone/40 hover:text-bone'
                        }`}
                      >
                        <div className="text-sm font-medium text-bone">{unit.label}</div>
                        <div className="text-xs text-ash mt-0.5">{unit.neighborhood}</div>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}

            <fieldset className="space-y-1">
              <legend className="text-xs font-medium text-bone/90 mb-2">Serviços</legend>
              {config.services.map((service) => (
                <label key={service.id} className="flex items-center gap-3 min-h-[40px] text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-sand"
                    checked={chosen.some((c) => c.id === service.id)}
                    onChange={() => toggle(service.id)}
                  />
                  {service.name}
                </label>
              ))}
            </fieldset>

            {/* Nome opcional */}
            <div className="space-y-2">
              <label htmlFor="booking-name" className="block text-xs font-medium text-bone/90">
                Seu nome (opcional)
              </label>
              <input
                id="booking-name"
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Como podemos te chamar"
                className="w-full min-h-[46px] bg-obsidian border border-bone/20 px-3.5 text-sm text-bone placeholder:text-ash/60 focus:outline-none focus:border-sand"
              />
            </div>

            {/* Dia preferido */}
            <fieldset className="space-y-2.5">
              <legend className="text-xs font-medium text-bone/90">Dia de preferência</legend>
              <div className="flex flex-wrap gap-2">
                {DAY_OPTIONS.map((day) => {
                  const active = preferredDay === day;
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => setPreferredDay(day)}
                      className={`px-3.5 py-2 min-h-[38px] text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand ${
                        active
                          ? 'bg-bone text-obsidian border-bone'
                          : 'border-bone/15 text-ash hover:text-bone hover:border-bone/40'
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Período */}
            <fieldset className="space-y-2.5">
              <legend className="text-xs font-medium text-bone/90">Período</legend>
              <div className="grid grid-cols-3 gap-2">
                {PERIOD_OPTIONS.map((period) => {
                  const active = preferredPeriod === period;
                  return (
                    <button
                      key={period}
                      type="button"
                      onClick={() => setPreferredPeriod(period)}
                      className={`px-3 py-2.5 min-h-[42px] text-xs font-medium border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand ${
                        active
                          ? 'bg-bone text-obsidian border-bone'
                          : 'border-bone/15 text-ash hover:text-bone hover:border-bone/40'
                      }`}
                    >
                      {period}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>
        </div>

        {/* Rodapé com ação real */}
        <div className="p-6 border-t hairline-dark bg-obsidian space-y-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 bg-bone text-obsidian text-sm font-semibold px-6 py-3.5 hover:bg-sand transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={2} />
            <span>Agendar pelo WhatsApp</span>
          </a>

          {config.externalBookingUrl && (
            <a
              href={config.externalBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-1.5 border border-bone/25 text-bone text-xs font-medium px-5 py-2.5 hover:border-sand hover:text-sand transition-colors"
            >
              <span>{config.externalBookingLabel || 'Abrir plataforma de agendamento'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.8} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
