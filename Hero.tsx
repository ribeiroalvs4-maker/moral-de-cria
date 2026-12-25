import {useEffect, useRef} from 'react';
import {BarbershopConfig, MediaAsset} from '../config/types';

// Coloque a foto recortada em src/assets/images/maquina.png: ela substitui o desenho.
const photo = Object.values(
  import.meta.glob<string>('../assets/images/maquina.{png,webp}', {eager: true, import: 'default'}),
)[0];

interface HeroProps {
  config: BarbershopConfig;
  backgroundMedia: MediaAsset;
  onOpenBooking: () => void;
}

export function Hero({config, backgroundMedia, onOpenBooking}: HeroProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onScroll = () =>
      ref.current?.style.setProperty('--y', String(Math.min(window.scrollY, 900)));
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section ref={ref} id="inicio" className="hero relative min-h-[100svh] overflow-hidden flex flex-col items-center justify-end text-center px-5 pt-24 pb-8">
      {(['left', 'right'] as const).map((side) => (
        <div key={side} className={`hero-side hero-${side}`} aria-hidden="true">
          <img src={backgroundMedia.src} alt="" style={{objectPosition: `${side} center`}} />
        </div>
      ))}
      <h1 className="hero-title font-display font-extrabold uppercase">{config.name}</h1>
      <div className="hero-clipper" aria-hidden="true">
        {photo ? (
          <img src={photo} alt="" />
        ) : (
          <svg viewBox="0 0 200 440">
            <defs>
              <linearGradient id="body" x1="0" x2="1">
                <stop stopColor="#0d0b12" />
                <stop offset=".4" stopColor="#4a3d66" />
                <stop offset="1" stopColor="#09070d" />
              </linearGradient>
            </defs>
            <path d="M45 28h110v34H45z" fill="#cfc8dc" />
            <path d="M49 28V6m10 22V6m10 22V6m10 22V6m10 22V6m10 22V6m10 22V6m10 22V6m10 22V6m10 22V6m10 22V6" stroke="#cfc8dc" strokeWidth="5" />
            <path d="M38 62h124l10 60c2 70-24 100-20 170l8 110c1 22-18 34-60 34s-61-12-60-34l8-110c4-70-22-100-20-170z" fill="url(#body)" stroke="#c4a7f7" strokeWidth="2" />
            <path d="M78 110h44l-8 210H86z" fill="#c4a7f7" opacity=".85" />
            <circle cx="100" cy="370" r="13" fill="none" stroke="#c4a7f7" strokeWidth="4" />
          </svg>
        )}
      </div>
      <div className="relative z-10 space-y-4">
        <p className="font-display text-2xl sm:text-3xl font-bold uppercase text-sand">{config.tagline}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <button type="button" onClick={onOpenBooking} className="bg-sand text-obsidian font-semibold px-8 min-h-[50px] cursor-pointer hover:bg-bone">
            Agendar horário
          </button>
          <a href="#servicos" className="inline-flex items-center border border-sand/60 px-8 min-h-[50px] hover:border-sand">
            Ver serviços
          </a>
        </div>
        <a href="#galeria" className="scroll-cue" aria-label="Rolar para a galeria de cortes"><span /></a>
      </div>
    </section>
  );
}
