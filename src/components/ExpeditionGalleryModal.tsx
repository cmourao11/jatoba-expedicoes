import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Images, Pause, Play, X } from 'lucide-react';
import type { Expedition } from '../types/expedition';

type GalleryItem = {
  src: string;
  title: string;
  alt?: string;
  type?: 'video';
  poster?: string;
};

const MEDIA_BY_DAYS: Record<number, GalleryItem[]> = {
  2: [
    { src: './images/fervedouro-jatoba-captura.jpg', title: 'Fervedouro Jatobá', alt: 'Água cristalina do Fervedouro Jatobá' },
    { src: './images/cachoeira-formiga.jpg', title: 'Cachoeira da Formiga', alt: 'Cachoeira da Formiga no Jalapão' },
    { src: './images/expedicao-4x4-catedral.jpg', title: 'Expedição 4x4 na Serra da Catedral', alt: 'Veículo 4x4 na Serra da Catedral' },
    { src: './media/jalapao-5-dias.mp4', title: 'Fervedouro Jatobá', type: 'video', poster: './images/fervedouro-jatoba-captura.jpg' },
    { src: './media/20261105-expedicao.mp4', title: 'Expedição pelo Jalapão', type: 'video', poster: './images/expedicao-4x4-catedral.jpg' },
  ],
  3: [
    { src: './images/galeria-3-dias-roteiro.jpeg', title: 'Arte do roteiro de 3 dias', alt: 'Roteiro ilustrado da expedição de três dias' },
    { src: './images/galeria-3-dias-paisagem.jpeg', title: 'Paisagem do Jalapão', alt: 'Paisagem enviada junto ao roteiro de três dias' },
    { src: './images/dunas-jalapao-real.jpg', title: 'Dunas do Jalapão', alt: 'Dunas e vereda de buritis no Jalapão' },
    { src: './media/dunas-jalapao.mp4', title: 'Dunas do Jalapão', type: 'video', poster: './images/dunas-jalapao-real.jpg' },
    { src: './media/jalapao-5-dias.mp4', title: 'Fervedouro Jatobá', type: 'video', poster: './images/fervedouro-jatoba-captura.jpg' },
  ],
  4: [
    { src: './images/galeria-4-dias-roteiro.jpeg', title: 'Arte do roteiro de 4 dias', alt: 'Roteiro ilustrado da expedição de quatro dias' },
    { src: './images/galeria-4-dias-paisagem.jpeg', title: 'Paisagem do Jalapão', alt: 'Paisagem enviada junto ao roteiro de quatro dias' },
    { src: './images/dunas-jalapao-real.jpg', title: 'Dunas do Jalapão', alt: 'Dunas e vereda de buritis no Jalapão' },
    { src: './media/dunas-jalapao.mp4', title: 'Dunas do Jalapão', type: 'video', poster: './images/dunas-jalapao-real.jpg' },
    { src: './media/20261103-expedicao.mp4', title: 'Cânion Sussuapara', type: 'video', poster: './images/canion-encantado.jpg' },
    { src: './media/jalapao-5-dias.mp4', title: 'Fervedouro Jatobá', type: 'video', poster: './images/fervedouro-jatoba-captura.jpg' },
  ],
  5: [
    { src: './images/jalapao-5-dias.jpeg', title: 'Arte completa do roteiro de 5 dias', alt: 'Programação completa ilustrada da expedição de cinco dias' },
    { src: './images/galeria-5-dias-paisagem.jpeg', title: 'Paisagem do Jalapão', alt: 'Paisagem enviada junto ao roteiro de cinco dias' },
    { src: './images/dunas-jalapao-real.jpg', title: 'Dunas do Jalapão', alt: 'Dunas e vereda de buritis no Jalapão' },
    { src: './media/jalapao-5-dias.mp4', title: 'Fervedouro Jatobá', type: 'video', poster: './images/fervedouro-jatoba-captura.jpg' },
    { src: './media/dunas-jalapao.mp4', title: 'Dunas do Jalapão', type: 'video', poster: './images/dunas-jalapao-real.jpg' },
    { src: './media/20261103-expedicao.mp4', title: 'Cânion Sussuapara', type: 'video', poster: './images/canion-encantado.jpg' },
  ],
};

interface ExpeditionGalleryModalProps {
  expedition: Expedition | null;
  onClose: () => void;
}

export function ExpeditionGalleryModal({ expedition, onClose }: ExpeditionGalleryModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const dialogRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const items = expedition
    ? [{ src: expedition.image, title: `Capa: ${expedition.title}`, alt: expedition.imageAlt }, ...(MEDIA_BY_DAYS[expedition.days] ?? MEDIA_BY_DAYS[2])]
    : [];

  useEffect(() => {
    if (!expedition) return;
    setActiveIndex(0);
    setIsPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') setActiveIndex((index) => (index - 1 + items.length) % items.length);
      if (event.key === 'ArrowRight') setActiveIndex((index) => (index + 1) % items.length);
      if (event.key === 'Tab') {
        const controls = dialogRef.current?.querySelectorAll<HTMLButtonElement>('button:not([disabled])');
        if (!controls?.length) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.querySelector<HTMLButtonElement>('button')?.focus();
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus();
    };
  }, [expedition, items.length, onClose]);

  useEffect(() => {
    if (!expedition || !isPlaying) return;
    const timeout = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % items.length);
    }, 3000);
    return () => window.clearTimeout(timeout);
  }, [activeIndex, expedition, isPlaying, items.length]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      video.muted = true;
      void video.play().catch(() => undefined);
    } else {
      video.pause();
    }
  }, [activeIndex, isPlaying]);

  if (!expedition || items.length === 0) return null;

  const active = items[activeIndex];
  const move = (direction: -1 | 1) => {
    setActiveIndex((index) => (index + direction + items.length) % items.length);
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-[#101613]/90 p-3 backdrop-blur-sm sm:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section ref={dialogRef} role="dialog" aria-modal="true" aria-label={`Galeria do roteiro ${expedition.title}`} className="flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#17211c] text-white shadow-2xl">
        <header className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="truncate text-sm font-extrabold sm:text-base">{expedition.title}</p>
            <p className="mt-0.5 text-xs text-white/65">Galeria automática · 3 s por mídia · {activeIndex + 1} de {items.length}</p>
          </div>
          <button type="button" onClick={() => setIsPlaying((playing) => !playing)} aria-label={isPlaying ? 'Pausar troca automática' : 'Retomar troca automática'} aria-pressed={isPlaying} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 transition hover:bg-white/20 focus-visible:outline-white">
            {isPlaying ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
          </button>
          <button type="button" onClick={onClose} aria-label="Fechar galeria" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 transition hover:bg-white/20 focus-visible:outline-white"><X aria-hidden="true" /></button>
        </header>

        <div className="relative flex min-h-0 flex-1 items-center justify-center bg-black/25">
          {active.type === 'video' ? (
            <video ref={videoRef} key={active.src} className="expedition-gallery-main" controls playsInline preload="metadata" muted={isPlaying} aria-label={active.title}>
              <source src={active.src} type="video/mp4" />
              Seu navegador não reproduz este vídeo.
            </video>
          ) : (
            <img key={active.src} className="expedition-gallery-main" src={active.src} alt={active.alt ?? active.title} />
          )}
          <button type="button" onClick={() => move(-1)} aria-label="Mídia anterior" className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-black/65 text-white shadow-lg transition hover:bg-[#D94E1F] sm:left-5 sm:h-12 sm:w-12"><ChevronLeft aria-hidden="true" /></button>
          <button type="button" onClick={() => move(1)} aria-label="Próxima mídia" className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-black/65 text-white shadow-lg transition hover:bg-[#D94E1F] sm:right-5 sm:h-12 sm:w-12"><ChevronRight aria-hidden="true" /></button>
        </div>

        <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <p aria-live="polite" className="min-w-0 truncate text-sm font-semibold">{active.title} <span className="font-normal text-white/65">· troca em 3 s {isPlaying ? '' : '· pausada'}</span></p>
          <span className="shrink-0 inline-flex items-center gap-1.5 text-xs text-white/65"><Images className="h-4 w-4" aria-hidden="true" /> Fotos e vídeos</span>
        </div>

        <div className="flex gap-2 overflow-x-auto border-t border-white/10 px-4 py-3 sm:px-6" aria-label="Selecionar mídia da galeria">
          {items.map((item, index) => (
            <button key={item.src} type="button" onClick={() => setActiveIndex(index)} aria-label={`Ver ${item.title}`} aria-current={index === activeIndex ? 'true' : undefined} className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition sm:h-16 sm:w-24 ${index === activeIndex ? 'border-[#E7B94E]' : 'border-transparent opacity-65 hover:opacity-100'}`}>
              <img src={item.type === 'video' ? item.poster : item.src} alt="" className="h-full w-full object-cover" />
              {item.type === 'video' && <span className="absolute inset-0 grid place-items-center bg-black/25 text-xs font-bold">▶</span>}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
