import {useEffect, useMemo, useState} from 'react';
import {ArrowUpRight, X} from 'lucide-react';
import {BarbershopConfig, GalleryItem} from '../config/types';
import {Reveal} from './Reveal';
import {SafeImage} from './SafeImage';

interface GallerySectionProps {
  config: BarbershopConfig;
  items: GalleryItem[];
}

type GalleryFilter = 'todos' | GalleryItem['category'];

export function GallerySection({config, items}: GallerySectionProps) {
  const filter = 'todos' as GalleryFilter;
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const visibleItems = useMemo(() => {
    if (filter === 'todos') return items;
    return items.filter((item) => item.category === filter);
  }, [filter, items]);

  useEffect(() => {
    if (!selected) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [selected]);

  return (
    <section
      id="galeria"
      className="bg-basalt text-bone py-20 sm:py-28 lg:py-36 scroll-mt-16 border-t hairline-dark"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10">
          <div className="space-y-4 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.06em] uppercase text-sand">
              Galeria
            </p>
            <h2 className="font-display font-extrabold uppercase text-bone tracking-[-0.01em] leading-[0.9] text-[clamp(2.75rem,6vw,5rem)] text-balance">
              Cortes da casa.
            </h2>
          </div>

          <a
            href={config.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-bone hover:text-sand transition-colors border-b border-bone/30 hover:border-sand pb-1 w-fit whitespace-nowrap"
          >
            <span>Ver trabalhos em {config.instagramHandle}</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
          </a>
        </Reveal>

        {/* Grade assimétrica editorial (sem caixas repetitivas) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start overflow-x-clip">
          {visibleItems.map((item, idx) => {
            const spanClass = ['md:col-span-5', 'md:col-span-4 md:mt-32', 'md:col-span-3 md:mt-12'][idx % 3];
            const aspectClass = 'aspect-[3/4]';

            return (
              <Reveal key={item.id} delayMs={idx * 70} from={idx % 2 ? 'right' : 'left'} className={spanClass}>
                <figure className="group">
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className={`relative block w-full overflow-hidden bg-obsidian text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand ${aspectClass}`}
                    aria-label={`Ampliar imagem: ${item.title}`}
                  >
                    <SafeImage
                      src={item.src}
                      alt={item.alt}
                      objectPosition={item.objectPosition}
                      className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-obsidian/0 group-hover:bg-obsidian/15 transition-colors duration-300"
                    />
                  </button>

                  <figcaption className="mt-4 flex items-baseline justify-between gap-4 border-b hairline-dark pb-4">
                    <div className="space-y-1">
                      <h3 className="text-base font-semibold text-bone group-hover:text-sand transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-ash leading-relaxed max-w-[46ch]">
                        {item.subtitle}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-ash uppercase shrink-0">
                      {item.category}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-10 text-xs text-ash max-w-[68ch]">
          As imagens exibidas acima representam a direção artística proposta para a Moral de Cria e podem ser substituídas em um único arquivo de configuração pelas fotografias reais autorizadas do perfil {config.instagramHandle}.
        </p>
      </div>

      {/* Lightbox acessível */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 bg-obsidian/94 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-basalt border hairline-dark overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b hairline-dark">
              <div>
                <h3 className="text-base font-semibold text-bone">{selected.title}</h3>
                <p className="text-xs text-ash">{selected.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Fechar visualização"
                className="inline-flex items-center justify-center w-10 h-10 text-bone hover:text-sand transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand"
              >
                <X className="w-5 h-5" strokeWidth={1.75} />
              </button>
            </div>
            <div className="bg-obsidian flex items-center justify-center max-h-[75vh] overflow-hidden">
              <SafeImage
                src={selected.src}
                alt={selected.alt}
                objectPosition={selected.objectPosition}
                className="w-full h-full max-h-[75vh] object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
