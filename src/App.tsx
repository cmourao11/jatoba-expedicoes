import { useCallback, useMemo, useState } from 'react';
import { AttractionsShowcase } from './components/AttractionsShowcase';
import { CompareModal } from './components/CompareModal';
import { ExpeditionExplorer } from './components/ExpeditionExplorer';
import { ExpeditionGalleryModal } from './components/ExpeditionGalleryModal';
import { HeroSearch } from './components/HeroSearch';
import { IncludedSection } from './components/IncludedSection';
import { ItineraryModal } from './components/ItineraryModal';
import { JatobaIntro } from './components/JatobaIntro';
import { MediaGallery } from './components/MediaGallery';
import { Navbar } from './components/Navbar';
import { QuoteModal } from './components/QuoteModal';
import { SeasonalityPlanner } from './components/SeasonalityPlanner';
import { SocialAndFaq } from './components/SocialAndFaq';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import { EXPEDITIONS } from './data/jatobaData';
import type { Expedition, SearchFilters } from './types/expedition';
import { buildWhatsAppUrl } from './utils/quoteUrl';

const INITIAL_FILTERS: SearchFilters = {
  region: 'todos',
  duration: 'todos',
  modality: 'todos',
  travelers: 2,
  query: '',
};

export function App() {
  const [filters, setFilters] = useState<SearchFilters>(INITIAL_FILTERS);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [detailExpedition, setDetailExpedition] = useState<Expedition | null>(null);
  const [galleryExpedition, setGalleryExpedition] = useState<Expedition | null>(null);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteExpedition, setQuoteExpedition] = useState<Expedition | null>(null);
  const [preferredMonth, setPreferredMonth] = useState('Julho');

  const updateFilters = (patch: Partial<SearchFilters>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  };

  const filteredExpeditions = useMemo(() => {
    return EXPEDITIONS.filter((exp) => {
      if (filters.region !== 'todos' && exp.region !== filters.region) return false;
      if (filters.duration === '2' && exp.days !== 2) return false;
      if (filters.duration === '3' && exp.days !== 3) return false;
      if (filters.duration === '4' && exp.days !== 4) return false;
      if (filters.duration === '5' && exp.days !== 5) return false;
      if (filters.modality !== 'todos' && !exp.modalities.includes(filters.modality)) return false;

      if (filters.query.trim()) {
        const q = filters.query.toLowerCase();
        const haystack = [
          exp.title,
          exp.subtitle,
          exp.regionLabel,
          ...exp.mainAttractions,
          ...exp.baseCities,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [filters]);

  const toggleCompare = (id: string) => {
    setCompareIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : prev.length < 3 ? [...prev, id] : prev
    );
  };

  const comparedExpeditions = useMemo(
    () => EXPEDITIONS.filter((exp) => compareIds.includes(exp.id)),
    [compareIds]
  );

  const handleOpenQuote = (expedition?: Expedition) => {
    setQuoteExpedition(expedition ?? null);
    setQuoteModalOpen(true);
  };

  const handlePickMonth = (monthName: string) => {
    setPreferredMonth(monthName);
    setQuoteExpedition(null);
    setQuoteModalOpen(true);
  };

  const closeExpeditionGallery = useCallback(() => setGalleryExpedition(null), []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#131917]">
      <JatobaIntro />
      <Navbar
        compareCount={compareIds.length}
        onOpenCompare={() => setCompareOpen(true)}
        onOpenQuickQuote={() => handleOpenQuote()}
      />

      <main className="flex-1">
        <HeroSearch
          filters={filters}
          onUpdateFilters={updateFilters}
          totalMatches={filteredExpeditions.length}
        />

        <ExpeditionExplorer
          expeditions={filteredExpeditions}
          filters={filters}
          onUpdateFilters={updateFilters}
          onResetFilters={() => setFilters(INITIAL_FILTERS)}
          compareIds={compareIds}
          onToggleCompare={toggleCompare}
          onClearCompare={() => setCompareIds([])}
          onOpenCompare={() => setCompareOpen(true)}
          onOpenDetails={(exp) => setDetailExpedition(exp)}
          onSelectQuote={(exp) => handleOpenQuote(exp)}
          onOpenGallery={(exp) => setGalleryExpedition(exp)}
        />

        <IncludedSection />

        <AttractionsShowcase />

        <MediaGallery />

        <SeasonalityPlanner onPickMonthForQuote={handlePickMonth} />

        <SocialAndFaq onOpenQuoteModal={handleOpenQuote} />
      </main>

      {/* Persistent Floating Direct WhatsApp Button (follows scroll across entire site) */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        data-clickmax-cta="floating-whatsapp"
        aria-label="Falar agora pelo WhatsApp (63) 9131-0891"
        className={`fixed right-3.5 sm:right-5 z-40 inline-flex items-center gap-2 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full bg-[#128C7E] hover:bg-[#0D6E63] text-white text-xs sm:text-sm font-extrabold shadow-xl border-2 border-white/25 transition-all ${
          compareIds.length > 0 ? 'bottom-24 sm:bottom-20' : 'bottom-4 sm:bottom-5'
        }`}
      >
        <WhatsAppIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 text-[#4ADE80]" />
        <span className="sm:hidden">WhatsApp</span>
        <span className="hidden sm:inline">Chamar no WhatsApp</span>
      </a>

      <ItineraryModal
        expedition={detailExpedition}
        onClose={() => setDetailExpedition(null)}
        onRequestQuote={(exp) => handleOpenQuote(exp)}
      />

      <ExpeditionGalleryModal expedition={galleryExpedition} onClose={closeExpeditionGallery} />

      <CompareModal
        expeditions={comparedExpeditions}
        isOpen={compareOpen}
        onClose={() => setCompareOpen(false)}
        onSelectQuote={(exp) => handleOpenQuote(exp)}
      />

      {quoteModalOpen && (
        <QuoteModal
          key={`${quoteExpedition?.id ?? 'default'}-${preferredMonth}-${filters.travelers}`}
          initialExpedition={quoteExpedition}
          initialMonth={preferredMonth}
          initialTravelers={filters.travelers}
          onClose={() => setQuoteModalOpen(false)}
        />
      )}
    </div>
  );
}

export default App;
