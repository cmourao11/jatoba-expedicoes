import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Images, Pause, Play } from 'lucide-react';

type GalleryItem =
  | { type: 'image'; src: string; alt: string; title: string }
  | { type: 'video'; src: string; poster?: string; title: string };

const ITEMS: GalleryItem[] = [
  { type: 'image', src: './images/galeria-3-dias-roteiro.jpeg', alt: 'Arte do roteiro de três dias no Jalapão', title: 'Roteiro de 3 dias' },
  { type: 'image', src: './images/galeria-3-dias-paisagem.jpeg', alt: 'Paisagem do Jalapão enviada junto ao roteiro de três dias', title: 'Paisagens do Jalapão' },
  { type: 'image', src: './images/galeria-4-dias-roteiro.jpeg', alt: 'Arte do roteiro de quatro dias no Jalapão', title: 'Roteiro de 4 dias' },
  { type: 'image', src: './images/galeria-4-dias-paisagem.jpeg', alt: 'Paisagem do Jalapão enviada junto ao roteiro de quatro dias', title: 'Paisagens do Jalapão' },
  { type: 'image', src: './images/galeria-5-dias-roteiro.jpeg', alt: 'Arte completa do roteiro de cinco dias no Jalapão', title: 'Roteiro de 5 dias' },
  { type: 'image', src: './images/galeria-5-dias-paisagem.jpeg', alt: 'Paisagem do Jalapão enviada junto ao roteiro de cinco dias', title: 'Paisagens do Jalapão' },
  { type: 'image', src: './images/galeria-whatsapp-1.jpeg', alt: 'Foto compartilhada por viajante durante uma expedição', title: 'Momentos da expedição' },
  { type: 'image', src: './images/galeria-whatsapp-2.jpeg', alt: 'Foto compartilhada de um atrativo do Jalapão', title: 'Momentos da expedição' },
  { type: 'image', src: './images/galeria-whatsapp-3.jpeg', alt: 'Foto compartilhada das paisagens do Jalapão', title: 'Momentos da expedição' },
  { type: 'video', src: './media/jalapao-5-dias.mp4', poster: './images/fervedouro-jatoba-captura.jpg', title: 'Fervedouro Jatobá' },
  { type: 'video', src: './media/dunas-jalapao.mp4', poster: './images/dunas-jalapao-real.jpg', title: 'Dunas do Jalapão' },
  { type: 'video', src: './media/20261103-expedicao.mp4', poster: './images/canion-encantado.jpg', title: 'Cânion Sussuapara' },
  { type: 'video', src: './media/20261105-expedicao.mp4', poster: './images/expedicao-4x4-catedral.jpg', title: 'Expedição 4x4 pelo Jalapão' },
];

export function MediaGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const active = ITEMS[activeIndex];

  const move = (direction: -1 | 1) => {
    setActiveIndex((index) => (index + direction + ITEMS.length) % ITEMS.length);
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setIsPlaying(false);
    const section = sectionRef.current;
    if (!section || !('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isPlaying || !isVisible) return;
    const timeout = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % ITEMS.length);
    }, 3000);
    return () => window.clearTimeout(timeout);
  }, [activeIndex, isPlaying, isVisible]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying && isVisible) {
      video.muted = true;
      void video.play().catch(() => undefined);
    } else {
      video.pause();
    }
  }, [activeIndex, isPlaying, isVisible]);

  return (
    <section ref={sectionRef} aria-labelledby="galeria-title" className="mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-20 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#0B6E69] sm:text-xs">Fotos, roteiros e vídeos</span>
          <h2 id="galeria-title" className="mt-1 text-xl font-extrabold text-[#131917] sm:text-3xl">Veja mais do Jalapão</h2>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-[#5A6560] sm:text-sm">{activeIndex + 1} / {ITEMS.length}</span>
          <button type="button" onClick={() => setIsPlaying((playing) => !playing)} aria-label={isPlaying ? 'Pausar apresentação da galeria' : 'Retomar apresentação da galeria'} aria-pressed={isPlaying} className="inline-flex items-center gap-1.5 rounded-full border border-[#D4CEC2] bg-white px-3 py-2 text-xs font-bold text-[#26372D] transition hover:border-[#0B6E69]">
            {isPlaying ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
            {isPlaying ? 'Pausar' : 'Reproduzir'}
          </button>
        </div>
      </div>

      <div className="relative mt-5 overflow-hidden rounded-2xl border border-[#E4DFD5] bg-[#17261e] shadow-lg sm:mt-8">
        {active.type === 'video' ? (
          <video ref={videoRef} key={active.src} className="gallery-media" controls playsInline preload="metadata" muted={isPlaying} poster={active.poster} aria-label={active.title}>
            <source src={active.src} type="video/mp4" />
            Seu navegador não reproduz este vídeo.
          </video>
        ) : (
          <img key={active.src} className="gallery-media" src={active.src} alt={active.alt} loading="lazy" />
        )}

        <button type="button" onClick={() => move(-1)} aria-label="Ver item anterior da galeria" className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-[#131917]/75 text-white shadow-md transition hover:bg-[#131917] focus-visible:outline-white sm:left-5 sm:h-12 sm:w-12">
          <ChevronLeft aria-hidden="true" />
        </button>
        <button type="button" onClick={() => move(1)} aria-label="Ver próximo item da galeria" className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-[#131917]/75 text-white shadow-md transition hover:bg-[#131917] focus-visible:outline-white sm:right-5 sm:h-12 sm:w-12">
          <ChevronRight aria-hidden="true" />
        </button>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-5 pb-5 pt-12 text-white sm:px-7 sm:pb-7">
          <p className="text-base font-bold sm:text-xl">{active.title}</p>
          <p className="mt-1 text-xs text-white/75 sm:text-sm">{isVisible && isPlaying ? 'Troca automática a cada 3 segundos · use as setas ou pause para explorar' : 'Use as setas para continuar explorando'}</p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-2" aria-label="Selecionar item da galeria">
        {ITEMS.map((item, index) => (
          <button key={item.src} type="button" onClick={() => setActiveIndex(index)} aria-label={`Ver ${index + 1}: ${item.title}`} aria-current={index === activeIndex ? 'true' : undefined} className={`h-2.5 rounded-full transition-all ${index === activeIndex ? 'w-7 bg-[#D94E1F]' : 'w-2.5 bg-[#B9B5AA] hover:bg-[#0B6E69]'}`} />
        ))}
      </div>
      <div className="mt-2 flex items-center justify-center gap-1.5 text-[11px] font-semibold text-[#5A6560]">
        <Images className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Fotos, artes dos roteiros e vídeos enviados</span>
      </div>
    </section>
  );
}
