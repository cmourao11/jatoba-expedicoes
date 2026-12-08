import { Check, Copy, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { BRAND_INFO, EXPEDITIONS, SEASON_MONTHS } from '../data/jatobaData';
import type { Expedition } from '../types/expedition';
import { buildQuoteMessage, buildWhatsAppUrl } from '../utils/quoteUrl';
import { WhatsAppIcon } from './WhatsAppIcon';

interface QuoteModalProps {
  initialExpedition: Expedition | null;
  initialMonth: string;
  initialTravelers: number;
  onClose: () => void;
}

export function QuoteModal({
  initialExpedition,
  initialMonth,
  initialTravelers,
  onClose,
}: QuoteModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [chosenExpId, setChosenExpId] = useState<string>(
    initialExpedition?.id ?? EXPEDITIONS[2].id
  );
  const [modalityLabel, setModalityLabel] = useState('Carro Compartilhado');
  const [travelers, setTravelers] = useState(initialTravelers);
  const [month, setMonth] = useState(initialMonth || 'Julho');
  const [name, setName] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    closeBtnRef.current?.focus();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const activeExp = EXPEDITIONS.find((e) => e.id === chosenExpId) ?? EXPEDITIONS[2];

  const messagePreview = buildQuoteMessage({
    expeditionTitle: activeExp.title,
    regionLabel: activeExp.regionLabel,
    days: activeExp.days,
    modalityLabel,
    travelers,
    preferredMonth: month,
    travelerName: name,
  });

  const whatsappDirectHref = buildWhatsAppUrl(messagePreview);

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(messagePreview);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white text-[#131917] rounded-2xl max-w-lg w-full overflow-hidden border border-[#E4DFD5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#131917] text-white px-5 py-4 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#4ADE80]">
              Atendimento Direto · WhatsApp {BRAND_INFO.whatsappDisplay}
            </span>
            <h2 id="quote-modal-title" className="text-lg font-extrabold">
              Consultar Datas e Disponibilidade
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar simulador"
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div>
            <label htmlFor="quote-exp" className="block text-xs font-bold text-[#4D5753] mb-1">
              Roteiro Desejado
            </label>
            <select
              id="quote-exp"
              value={activeExp.id}
              onChange={(e) => setChosenExpId(e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-[#D4CEC2] text-sm font-semibold bg-[#FAF8F5]"
            >
              {EXPEDITIONS.map((exp) => (
                <option key={exp.id} value={exp.id}>
                  {exp.title} ({exp.days} dias · {exp.regionLabel})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="quote-modality"
                className="block text-xs font-bold text-[#4D5753] mb-1"
              >
                Modalidade
              </label>
              <select
                id="quote-modality"
                value={modalityLabel}
                onChange={(e) => setModalityLabel(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-[#D4CEC2] text-sm font-semibold bg-[#FAF8F5]"
              >
                <option value="Carro Compartilhado">Carro Compartilhado</option>
                <option value="4x4 Privativo Exclusivo">4x4 Privativo Exclusivo</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="quote-travelers"
                className="block text-xs font-bold text-[#4D5753] mb-1"
              >
                Nº de Viajantes
              </label>
              <input
                id="quote-travelers"
                type="number"
                min={1}
                max={20}
                value={travelers}
                onChange={(e) => setTravelers(Number(e.target.value) || 1)}
                className="w-full px-3 py-2.5 rounded-lg border border-[#D4CEC2] text-sm font-semibold bg-[#FAF8F5] tabular-nums"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="quote-month" className="block text-xs font-bold text-[#4D5753] mb-1">
                Mês Previsto
              </label>
              <select
                id="quote-month"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-[#D4CEC2] text-sm font-semibold bg-[#FAF8F5]"
              >
                {SEASON_MONTHS.map((m) => (
                  <option key={m.month} value={m.month}>
                    {m.month}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="quote-name" className="block text-xs font-bold text-[#4D5753] mb-1">
                Seu Nome (opcional)
              </label>
              <input
                id="quote-name"
                type="text"
                maxLength={60}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Ana Paula"
                className="w-full px-3 py-2.5 rounded-lg border border-[#D4CEC2] text-sm bg-[#FAF8F5]"
              />
            </div>
          </div>

          <div className="bg-[#FAF8F5] border border-[#E4DFD5] rounded-lg p-3">
            <span className="block text-[11px] font-bold uppercase text-[#5A6560] mb-1">
              Mensagem pronta para enviar no WhatsApp:
            </span>
            <pre className="text-xs text-[#2B3330] whitespace-pre-wrap font-sans leading-relaxed">
              {messagePreview}
            </pre>
          </div>

          <div className="flex flex-col gap-2 pt-1">
            <a
              href={whatsappDirectHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-lg bg-[#128C7E] hover:bg-[#0D6E63] text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Enviar Direto no WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleCopyMessage}
              className="w-full py-2.5 px-4 rounded-lg border border-[#D4CEC2] hover:bg-[#FAF8F5] text-[#131917] text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#0B6E69]" aria-hidden="true" />
                  <span>Texto copiado para a área de transferência!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copiar Resumo</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
