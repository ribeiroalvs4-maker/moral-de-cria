/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {type CSSProperties, useMemo, useState} from 'react';
import {
  activeBarbershopConfig,
  activeBrandMedia,
  activeBrandTheme,
  type UnitLocation,
} from './config';
import {AboutSection} from './components/AboutSection';
import {BookingSheet} from './components/BookingSheet';
import {Footer} from './components/Footer';
import {GallerySection} from './components/GallerySection';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {LocationSection} from './components/LocationSection';
import {ServicesSection} from './components/ServicesSection';
import {TeamSection} from './components/TeamSection';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingUnit, setBookingUnit] = useState<UnitLocation | undefined>(
    activeBarbershopConfig.units[0],
  );
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const toggleService = (id: string) =>
    setSelectedIds((ids) => (ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]));

  // Aplica os tokens do tema selecionado diretamente como variáveis CSS no root
  const themeVars = useMemo(
    () =>
      ({
        '--brand-bg-primary': activeBrandTheme.colors.bgPrimary,
        '--brand-bg-secondary': activeBrandTheme.colors.bgSecondary,
        '--brand-bg-contrast': activeBrandTheme.colors.bgContrast,
        '--brand-text-primary': activeBrandTheme.colors.textPrimary,
        '--brand-text-muted': activeBrandTheme.colors.textMuted,
        '--brand-text-contrast': activeBrandTheme.colors.textContrast,
        '--brand-text-contrast-muted': activeBrandTheme.colors.textContrastMuted,
        '--brand-accent': activeBrandTheme.colors.accent,
        '--brand-font-display': activeBrandTheme.typography.displayFont,
        '--brand-font-body': activeBrandTheme.typography.bodyFont,
        '--brand-font-mono': activeBrandTheme.typography.monoFont,
      }) as CSSProperties,
    [],
  );

  const openBooking = (options?: {unit?: UnitLocation}) => {
    if (options?.unit) setBookingUnit(options.unit);
    setBookingOpen(true);
  };

  return (
    <div style={themeVars} className="min-h-screen bg-obsidian text-bone font-sans">
      <Header
        config={activeBarbershopConfig}
        onOpenBooking={() => openBooking()}
      />

      <main>
        <Hero
          config={activeBarbershopConfig}
          backgroundMedia={activeBrandMedia.heroBackground}
          onOpenBooking={() => openBooking()}
        />

        <GallerySection
          config={activeBarbershopConfig}
          items={activeBrandMedia.gallery}
        />

        <AboutSection
          config={activeBarbershopConfig}
          portraitMedia={activeBrandMedia.aboutPortrait}
          onOpenBooking={() => openBooking()}
        />

        <ServicesSection
          config={activeBarbershopConfig}
          selectedIds={selectedIds}
          onToggle={toggleService}
          onContinue={() => openBooking()}
        />

        <TeamSection config={activeBarbershopConfig} />

        <LocationSection
          config={activeBarbershopConfig}
          onOpenBookingWithUnit={(unit) => openBooking({unit})}
        />
      </main>

      <Footer config={activeBarbershopConfig} />

      <BookingSheet
        open={bookingOpen}
        config={activeBarbershopConfig}
        initialUnit={bookingUnit}
        selectedIds={selectedIds}
        onToggle={toggleService}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
