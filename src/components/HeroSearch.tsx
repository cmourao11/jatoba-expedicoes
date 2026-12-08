import { CalendarDays, CheckCircle2, Compass, MapPin, Search, ShieldCheck, Users } from 'lucide-react';
import { BRAND_INFO } from '../data/jatobaData';
import type { ModalitySlug, RegionSlug, SearchFilters } from '../types/expedition';

interface HeroSearchProps {
  filters: SearchFilters;
  onUpdateFilters: (patch: Partial<SearchFilters>) => void;
  totalMatches: number;
}

export function HeroSearch({ filters, onUpdateFilters, totalMatches }: HeroSearchProps) {
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const el = document.getElementById('roteiros');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const quickTabs: { label: string; region: RegionSlug; sub: string }[] = [
    { label: 'Todos os Destinos', region: 'todos', sub: '5 roteiros' },
    { label: 'Jalapão', region: 'jalapao', sub: '2, 3, 4 e 5 dias' },
    { label: 'Serras Gerais', region: 'serras-gerais', sub: 'Roteiro de 4 dias' },
  ];

  return (
    <section className="relative bg-[#131917] text-[#FAF8F5] overflow-hidden border-b border-[#25302C]">
      {/* Editorial Background Image + High-Contrast Scrim */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <img
          src="./images/hero-jalapao.jpg"
          alt=""
          className="w-full h-full object-cover object-center opacity-35"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(19,25,23,0.82) 0%, rgba(19,25,23,0.74) 52%, rgba(19,25,23,0.97) 100%)',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-7 sm:pt-14 sm:pb-16">
        {/* Top Tag + Real Social Authority */}
        <div className="flex flex-wrap items-center gap-2 mb-3 sm:mb-5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#0B6E69]/90 text-[11px] sm:text-xs font-semibold tracking-wide uppercase text-white">
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            Ecoturismo 4x4 · Tocantins
          </span>
          <a
            href={BRAND_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/10 hover:bg-white/15 text-xs font-medium text-[#E5ECE9] transition-colors tabular-nums"
          >
            <span>Comunidade {BRAND_INFO.handle}:</span>
            <strong className="text-white">{BRAND_INFO.followers} seguidores</strong>
            <span>· {BRAND_INFO.postsCount} expedições publicadas</span>
          </a>
        </div>

        {/* Headline */}
        <div className="max-w-3xl">
          <h1 className="text-2xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
            Compare e viva expedições completas pelo{' '}
            <span className="text-[#F47B50]">Jalapão e Serras Gerais</span>.
          </h1>
          <p className="mt-2.5 sm:mt-4 text-sm sm:text-lg text-[#D0D8D4] max-w-2xl leading-relaxed">
            {BRAND_INFO.tagline} Saídas de{' '}
            <strong className="text-white font-semibold">Palmas - TO</strong> em veículos 4x4
            preparados com hospedagem, alimentação regional e entradas dos atrativos inclusas.
          </p>
        </div>

        {/* KAYAK-Inspired Category Tabs */}
        <div
          className="mt-5 sm:mt-8 flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 sm:pb-2 no-scrollbar"
          role="tablist"
          aria-label="Filtrar por região do Tocantins"
        >
          {quickTabs.map((tab) => {
            const active = filters.region === tab.region;
            return (
              <button
                key={tab.region}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onUpdateFilters({ region: tab.region })}
                className={`px-3 py-2 sm:px-4 sm:py-2.5 rounded-t-lg text-left transition-colors shrink-0 cursor-pointer border-b-2 ${
                  active
                    ? 'bg-white text-[#131917] border-[#D94E1F]'
                    : 'bg-white/10 text-[#E5ECE9] border-transparent hover:bg-white/15'
                }`}
              >
                <span className="block text-xs sm:text-sm font-bold">{tab.label}</span>
                <span
                  className={`hidden sm:block text-[11px] ${
                    active ? 'text-[#525E59]' : 'text-[#B2C0BA]'
                  }`}
                >
                  {tab.sub}
                </span>
              </button>
            );
          })}
        </div>

        {/* KAYAK-Inspired Multi-Segment Search Box */}
        <form
          onSubmit={handleSearchSubmit}
          className="bg-white text-[#131917] rounded-b-xl rounded-tr-xl p-2.5 sm:p-3.5 shadow-xl border border-[#E4DFD5]"
          aria-label="Buscador de expedições"
        >
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-2 sm:gap-2.5">
            {/* Segment 1: Região */}
            <div className="col-span-1 lg:col-span-3 bg-[#F6F4EF] hover:bg-[#EFECE4] transition-colors rounded-lg px-2.5 py-2 sm:px-3.5 sm:py-2.5 border border-transparent focus-within:border-[#D94E1F] focus-within:bg-white">
              <label
                htmlFor="hero-region"
                className="flex items-center gap-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#5A6560]"
              >
                <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#D94E1F] shrink-0" aria-hidden="true" />
                <span className="truncate">Destino</span>
              </label>
              <select
                id="hero-region"
                value={filters.region}
                onChange={(e) => onUpdateFilters({ region: e.target.value as RegionSlug })}
                className="mt-0.5 sm:mt-1 w-full bg-transparent text-xs sm:text-sm font-bold text-[#131917] focus:outline-none cursor-pointer"
              >
                <option value="todos">Todos (TO)</option>
                <option value="jalapao">Jalapão</option>
                <option value="serras-gerais">Serras Gerais</option>
              </select>
            </div>

            {/* Segment 2: Duração */}
            <div className="col-span-1 lg:col-span-3 bg-[#F6F4EF] hover:bg-[#EFECE4] transition-colors rounded-lg px-2.5 py-2 sm:px-3.5 sm:py-2.5 border border-transparent focus-within:border-[#D94E1F] focus-within:bg-white">
              <label
                htmlFor="hero-duration"
                className="flex items-center gap-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#5A6560]"
              >
                <CalendarDays className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#0B6E69] shrink-0" aria-hidden="true" />
                <span className="truncate">Duração</span>
              </label>
              <select
                id="hero-duration"
                value={filters.duration}
                onChange={(e) =>
                  onUpdateFilters({
                    duration: e.target.value as SearchFilters['duration'],
                  })
                }
                className="mt-0.5 sm:mt-1 w-full bg-transparent text-xs sm:text-sm font-bold text-[#131917] focus:outline-none cursor-pointer tabular-nums"
              >
                <option value="todos">2 a 5 dias</option>
                <option value="2">2 Dias / 1 Noite</option>
                <option value="3">3 Dias / 2 Noites</option>
                <option value="4">4 Dias / 3 Noites</option>
                <option value="5">5 Dias / 4 Noites</option>
              </select>
            </div>

            {/* Segment 3: Modalidade */}
            <div className="col-span-1 lg:col-span-2 bg-[#F6F4EF] hover:bg-[#EFECE4] transition-colors rounded-lg px-2.5 py-2 sm:px-3.5 sm:py-2.5 border border-transparent focus-within:border-[#D94E1F] focus-within:bg-white">
              <label
                htmlFor="hero-modality"
                className="flex items-center gap-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#5A6560]"
              >
                <Compass className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#0B6E69] shrink-0" aria-hidden="true" />
                <span className="truncate">Modalidade</span>
              </label>
              <select
                id="hero-modality"
                value={filters.modality}
                onChange={(e) => onUpdateFilters({ modality: e.target.value as ModalitySlug })}
                className="mt-0.5 sm:mt-1 w-full bg-transparent text-xs sm:text-sm font-bold text-[#131917] focus:outline-none cursor-pointer"
              >
                <option value="todos">Grupo ou Priv.</option>
                <option value="compartilhado">Compartilhado</option>
                <option value="privativo">4x4 Privativo</option>
              </select>
            </div>

            {/* Segment 4: Viajantes */}
            <div className="col-span-1 lg:col-span-2 bg-[#F6F4EF] hover:bg-[#EFECE4] transition-colors rounded-lg px-2.5 py-2 sm:px-3.5 sm:py-2.5 border border-transparent focus-within:border-[#D94E1F] focus-within:bg-white">
              <label
                htmlFor="hero-travelers"
                className="flex items-center gap-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#5A6560]"
              >
                <Users className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#D94E1F] shrink-0" aria-hidden="true" />
                <span className="truncate">Viajantes</span>
              </label>
              <select
                id="hero-travelers"
                value={filters.travelers}
                onChange={(e) => onUpdateFilters({ travelers: Number(e.target.value) })}
                className="mt-0.5 sm:mt-1 w-full bg-transparent text-xs sm:text-sm font-bold text-[#131917] focus:outline-none cursor-pointer tabular-nums"
              >
                <option value={1}>1 viajante</option>
                <option value={2}>2 viajantes</option>
                <option value={3}>3 viajantes</option>
                <option value={4}>4 viajantes</option>
                <option value={6}>6+ viajantes</option>
              </select>
            </div>

            {/* Primary KAYAK-style Action Button */}
            <div className="col-span-2 lg:col-span-2 flex">
              <button
                type="submit"
                className="w-full min-h-[44px] sm:min-h-[54px] rounded-lg bg-[#D94E1F] hover:bg-[#B83D14] text-white font-extrabold text-xs sm:text-sm px-4 flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm tabular-nums"
              >
                <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Ver {totalMatches} Roteiros</span>
              </button>
            </div>
          </div>
        </form>

        {/* All-Inclusive Pillars Bar */}
        <div className="mt-4 sm:mt-6 grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 text-[11px] sm:text-sm text-[#DCE3DF]">
          {BRAND_INFO.pillars.map((pillar) => (
            <div
              key={pillar}
              className="flex items-center gap-1.5 sm:gap-2 bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 sm:px-3 sm:py-2"
            >
              <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#34B3A8] shrink-0" aria-hidden="true" />
              <span className="font-medium leading-tight">{pillar}</span>
            </div>
          ))}
        </div>

        <p className="hidden sm:flex mt-3 text-xs text-[#9BA8A3] items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-[#34B3A8] shrink-0" aria-hidden="true" />
          Operação local especializada no Tocantins — você só se preocupa em pousar em Palmas (PMW).
        </p>
      </div>
    </section>
  );
}
