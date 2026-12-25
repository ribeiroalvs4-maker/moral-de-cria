interface BrandMarkProps {
  name: string;
  logoUrl?: string;
  className?: string;
}

/**
 * Renderiza a logo oficial quando `logoUrl` for fornecido em barbershop.config.ts.
 * Caso contrário, exibe apenas o wordmark tipográfico minimalista.
 */
export function BrandMark({name, logoUrl, className = ''}: BrandMarkProps) {
  if (logoUrl) {
    return (
      <img
        src={logoUrl}
        alt={name}
        referrerPolicy="no-referrer"
        className={`h-8 w-auto object-contain ${className}`}
      />
    );
  }

  return (
    <span
      className={`font-display text-2xl font-extrabold uppercase tracking-[0.04em] leading-none whitespace-nowrap shrink-0 ${className}`}
    >
      {name}
    </span>
  );
}

/**
 * Traço arquitetônico minimalista inspirado nas casas escalonadas de comunidade.
 * Usado com extrema moderação como assinatura gráfica complementar à fotografia.
 */
export function CommunitySkylineMark({className = ''}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 120 34"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M2 32V20h14v12M16 32V12h16v20M32 32V16h12v16M44 32V6h18v26M62 32V14h15v18M77 32V9h14v23M91 32V18h13v14M104 32V23h14v9"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="square"
      />
      <line x1="0" y1="32.5" x2="120" y2="32.5" stroke="currentColor" strokeWidth="1" opacity="0.55" />
    </svg>
  );
}
