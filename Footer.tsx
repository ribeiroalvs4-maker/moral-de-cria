import {useState} from 'react';
import {ChevronDown} from 'lucide-react';
import {BarbershopConfig} from '../config/types';
import {buildWhatsAppUrl} from '../utils/booking';
import {BrandMark, CommunitySkylineMark} from './BrandMark';

interface FooterProps {
  config: BarbershopConfig;
}

export function Footer({config}: FooterProps) {
  const [showPending, setShowPending] = useState(false);
  const primaryUnit = config.units[0];
  const whatsappUrl = buildWhatsAppUrl({
    brandName: config.name,
    unit: primaryUnit,
  });

  return (
    <footer className="bg-obsidian text-bone border-t hairline-dark">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b hairline-dark">
          {/* Marca */}
          <div className="md:col-span-5 space-y-5">
            <a
              href="#inicio"
              className="inline-block text-bone hover:text-sand transition-colors"
            >
              <BrandMark name={config.name} logoUrl={config.logoUrl} className="text-4xl" />
            </a>
            <p className="text-sm text-ash leading-relaxed max-w-[36ch]">
              {config.tagline}. Cultura urbana, cuidado técnico e experiência minimalista no Rio de Janeiro.
            </p>
            <CommunitySkylineMark className="w-28 h-8 text-bone/35" />
          </div>

          {/* Navegação */}
          <div className="md:col-span-3 space-y-4">
            <p className="text-xs font-medium text-sand uppercase tracking-[0.06em]">
              Navegação
            </p>
            <ul className="space-y-2.5 text-sm">
              {config.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-bone/80 hover:text-sand transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato e unidades */}
          <div className="md:col-span-4 space-y-4">
            <p className="text-xs font-medium text-sand uppercase tracking-[0.06em]">
              Contato
            </p>
            <div className="space-y-2.5 text-sm text-bone/80">
              {primaryUnit && (
                <p>
                  {primaryUnit.address} — {primaryUnit.neighborhood}, {primaryUnit.city}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2">
                <a
                  href={config.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-bone border-b border-bone/30 hover:border-sand hover:text-sand pb-0.5 transition-colors"
                >
                  Instagram
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-bone border-b border-bone/30 hover:border-sand hover:text-sand pb-0.5 transition-colors"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Linha final + checklist discreto para o proprietário */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-ash">
          <p>{config.footerNote}</p>

          {config.pendingChecklist.length > 0 && (
            <button
              type="button"
              onClick={() => setShowPending((prev) => !prev)}
              aria-expanded={showPending}
              className="inline-flex items-center gap-1.5 text-ash hover:text-bone transition-colors cursor-pointer w-fit"
            >
              <span>Dados a confirmar ({config.pendingChecklist.length})</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  showPending ? 'rotate-180' : ''
                }`}
              />
            </button>
          )}
        </div>

        {showPending && (
          <div className="mt-6 border-t hairline-dark pt-6 text-xs text-ash space-y-2 max-w-3xl">
            <p className="text-bone/90 font-medium">
              Itens configuráveis em <span className="font-mono">src/config/barbershop.config.ts</span> e <span className="font-mono">src/config/media.config.ts</span>:
            </p>
            <ul className="space-y-1.5 list-disc pl-4 leading-relaxed">
              {config.pendingChecklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </footer>
  );
}
