import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {BarbershopConfig} from '../config/types';
import {BrandMark} from './BrandMark';

interface HeaderProps {
  config: BarbershopConfig;
  onOpenBooking: () => void;
}

export function Header({config, onOpenBooking}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
          scrolled || menuOpen
            ? 'bg-obsidian/92 backdrop-blur-md border-b hairline-dark'
            : 'bg-gradient-to-b from-obsidian/70 to-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto max-w-[1440px] h-16 md:h-20 px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-8">
          {/* Zona 1: Wordmark único, sem subtítulos ou badges */}
          <a
            href="#inicio"
            onClick={() => setMenuOpen(false)}
            className="text-bone hover:text-sand transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand focus-visible:ring-offset-4 focus-visible:ring-offset-obsidian whitespace-nowrap shrink-0"
            aria-label={`${config.name} — voltar ao início`}
          >
            <BrandMark name={config.name} logoUrl={config.logoUrl} />
          </a>

          {/* Zona 2: Links concisos em linha única */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-8"
          >
            {config.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative text-sm font-medium text-bone/80 hover:text-bone transition-colors duration-150 whitespace-nowrap shrink-0 py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-sand hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zona 3: 1 ação primária (desktop) / botão de menu (mobile) */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenBooking}
              className="hidden md:inline-flex items-center justify-center bg-bone text-obsidian text-xs font-semibold tracking-[0.02em] px-5 py-2.5 min-h-[40px] hover:bg-sand transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
            >
              Agendar horário
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 text-bone hover:text-sand transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand"
            >
              {menuOpen ? <X className="w-6 h-6" strokeWidth={1.6} /> : <Menu className="w-6 h-6" strokeWidth={1.6} />}
            </button>
          </div>
        </div>
      </header>

      {/* Menu mobile em tela cheia */}
      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 md:hidden bg-obsidian pt-24 pb-10 px-6 flex flex-col justify-between transition-all duration-300 ${
          menuOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-4'
        }`}
      >
        <nav aria-label="Navegação mobile" className="flex flex-col border-t hairline-dark">
          {config.navigation.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-baseline justify-between py-5 border-b hairline-dark text-bone hover:text-sand transition-colors"
            >
              <span className="font-display text-4xl font-bold uppercase tracking-[0.02em]">
                {item.label}
              </span>
              <span className="font-mono text-xs text-ash tabular-nums">
                0{idx + 1}
              </span>
            </a>
          ))}
        </nav>

        <div className="space-y-5">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenBooking();
            }}
            className="w-full min-h-[48px] bg-bone text-obsidian text-sm font-semibold px-6 py-3 hover:bg-sand transition-colors cursor-pointer"
          >
            Agendar horário
          </button>

          <div className="flex items-center justify-between text-xs text-ash">
            <span>{config.units[0]?.neighborhood}</span>
            <a
              href={config.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-bone hover:text-sand transition-colors"
            >
              {config.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
