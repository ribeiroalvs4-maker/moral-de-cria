import {BarbershopConfig, ServiceItem, UnitLocation} from '../config/types';

export interface BookingMessageInput {
  brandName: string;
  unit?: UnitLocation;
  service?: ServiceItem;
  preferredDay?: string;
  preferredPeriod?: string;
  clientName?: string;
}

export function buildWhatsAppUrl(input: BookingMessageInput): string {
  const digits = input.unit?.whatsappDigits || '5521978982586';
  const parts: string[] = [`Olá, ${input.brandName}! Gostaria de agendar um horário.`];

  if (input.clientName?.trim()) {
    parts.push(`Nome: ${input.clientName.trim()}`);
  }
  if (input.unit) {
    parts.push(`Unidade: ${input.unit.label} (${input.unit.neighborhood})`);
  }
  if (input.service) {
    parts.push(`Serviço: ${input.service.name}`);
  }
  if (input.preferredDay) {
    parts.push(`Dia preferido: ${input.preferredDay}`);
  }
  if (input.preferredPeriod) {
    parts.push(`Período: ${input.preferredPeriod}`);
  }

  const encoded = encodeURIComponent(parts.join('\n'));
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function buildMapsUrl(unit: UnitLocation): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(unit.mapsQuery)}`;
}

export function getPrimaryBookingLink(config: BarbershopConfig, unit?: UnitLocation): {
  href: string;
  isExternalPlatform: boolean;
} {
  const platformUrl = unit?.bookingUrl || config.externalBookingUrl;
  if (platformUrl) {
    return {href: platformUrl, isExternalPlatform: true};
  }
  return {
    href: buildWhatsAppUrl({
      brandName: config.name,
      unit: unit || config.units[0],
    }),
    isExternalPlatform: false,
  };
}
