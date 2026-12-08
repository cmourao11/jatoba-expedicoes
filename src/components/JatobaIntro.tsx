import { useEffect, useState } from 'react';

export function JatobaIntro() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const seen = window.sessionStorage.getItem('jatoba-intro-seen');
    if (seen) return;

    setVisible(true);
    const timeout = window.setTimeout(() => {
      setVisible(false);
      window.sessionStorage.setItem('jatoba-intro-seen', 'true');
    }, 1700);

    return () => window.clearTimeout(timeout);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="jatoba-intro fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#183322] text-[#FAF8F5]"
      aria-label="Jatobá Expedições: sua aventura no Jalapão começa agora"
      role="status"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_80%,rgba(210,139,43,0.28),transparent_55%)]" />
      <div className="relative flex flex-col items-center px-6 text-center">
        <img src="./favicon.svg" alt="" className="h-16 w-16 drop-shadow-lg" />
        <p className="mt-3 text-xs font-bold uppercase tracking-[0.35em] text-[#E6C57B]">Jatobá Expedições</p>
        <h1 className="mt-2 text-2xl font-extrabold sm:text-4xl">O Jalapão te espera</h1>
        <p className="mt-1 text-sm text-white/80">Estrada, natureza e boas histórias.</p>
        <svg className="mt-5 w-64 max-w-[80vw]" viewBox="0 0 320 110" fill="none" aria-hidden="true">
          <path d="M0 92 50 34l35 43 42-57 47 62 36-42 54 52 26-35 30 35H0Z" fill="#47694B" />
          <path d="m46 39 4-5 8 10-8-2-4-3Zm75-11 6-8 8 12-8-2-6-2Z" fill="#D9C28C" />
          <path d="M0 94c48-10 90-3 138 3 66 9 120-10 182-1v14H0V94Z" fill="#D7A54A" />
          <g className="intro-car">
            <path d="m72 77 10-18h77l15 18h18v23H61V84c0-4 5-7 11-7Z" fill="#F7F1DF" stroke="#24352B" strokeWidth="4" />
            <path d="m91 63-8 14h35V63H91Zm33 0v14h42l-12-14h-30Z" fill="#547881" stroke="#24352B" strokeWidth="3" />
            <path d="M57 83h136v12H57z" fill="#D94E1F" stroke="#24352B" strokeWidth="3" />
            <path d="M71 91h22m78 0h12" stroke="#FFF7E5" strokeWidth="4" />
            <circle cx="91" cy="99" r="11" fill="#202925" stroke="#D8D2C4" strokeWidth="4" />
            <circle cx="169" cy="99" r="11" fill="#202925" stroke="#D8D2C4" strokeWidth="4" />
            <path d="M106 84h38" stroke="#D94E1F" strokeWidth="3" />
          </g>
        </svg>
        <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/55">Palmas • Jalapão • Tocantins</span>
      </div>
    </div>
  );
}
