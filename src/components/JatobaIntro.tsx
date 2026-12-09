import { useEffect, useState } from 'react';

const INTRO_DURATION_MS = 6200;

export function JatobaIntro() {
  const [visible, setVisible] = useState(false);

  const dismiss = () => {
    setVisible(false);
  };

  useEffect(() => {
    setVisible(true);
    const timeout = window.setTimeout(dismiss, INTRO_DURATION_MS);
    return () => window.clearTimeout(timeout);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="jatoba-intro fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#17261e] text-[#FAF8F5]"
      aria-label="Jatobá Expedições: aventura pelo Jalapão"
      role="status"
    >
      <button
        type="button"
        onClick={dismiss}
        className="absolute right-4 top-4 z-20 rounded-full border border-white/40 bg-black/25 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-black/50"
      >
        Pular intro <span aria-hidden="true">×</span>
      </button>

      <div className="intro-sky absolute inset-0" />
      <div className="intro-sun absolute rounded-full" />
      <div className="intro-mountains absolute inset-x-0 bottom-[25%]" aria-hidden="true">
        <svg viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice" className="h-full w-full">
          <path d="M0 350 145 145l90 100L420 40l150 245 145-180 170 205 160-150 145 170 115-120 135 150v140H0Z" fill="#344e39" />
          <path d="m365 113 55-73 48 82-50-21-53 12Zm365 28 25-76 39 63-36-5-28 18Z" fill="#d8c08a" opacity=".9" />
          <path d="M0 327c175-48 302-8 439 4 172 15 279-57 458-39 209 21 348 3 543-42v150H0Z" fill="#526a3f" />
          <path d="M0 373c242-60 399 14 622-10 224-24 447-50 818-4v41H0Z" fill="#1c3525" />
        </svg>
      </div>
      <div className="intro-dust absolute inset-x-0 bottom-[20%] h-16" aria-hidden="true" />

      <div className="intro-jeep absolute bottom-[20%] left-1/2 z-10 w-[min(780px,94vw)] -translate-x-1/2" aria-hidden="true">
        <svg viewBox="0 0 760 340" className="w-full overflow-visible" fill="none">
          <ellipse cx="390" cy="313" rx="340" ry="20" fill="#111b16" opacity=".6" />
          <g className="jeep-body">
            {/* roof rack */}
            <path d="M178 104h317l30 19H161l17-19Z" fill="#262f2c" stroke="#151d19" strokeWidth="8" />
            <path d="M190 93h277m-249 0v11m205-11v11" stroke="#d4c8a8" strokeWidth="6" strokeLinecap="round" />
            {/* body and cabin */}
            <path d="m111 212 32-81c7-18 22-29 44-29h291c21 0 42 12 52 31l32 61 60 20 20 36v41H94v-45l17-34Z" fill="#eee9d8" stroke="#1e2923" strokeWidth="10" strokeLinejoin="round" />
            <path d="m174 132 24-19h119v70H151l23-51Zm159-19h140c12 0 24 8 31 20l28 50H333v-70Z" fill="#4d7277" stroke="#26342c" strokeWidth="8" />
            <path d="M319 113v73m14-73v74" stroke="#d7d0be" strokeWidth="7" />
            {/* front grille */}
            <path d="m536 184 63 21 30 31v35h-82l-24-54 13-33Z" fill="#e9e2d0" stroke="#1e2923" strokeWidth="8" />
            <path d="M558 208h46v51h-46z" fill="#28352f" />
            <path d="M568 211v45m12-45v45m12-45v45m12-45v45" stroke="#d3c8ac" strokeWidth="5" />
            {/* lights / bumper */}
            <path d="m603 212 22 9v23h-24l-9-15 11-17Z" fill="#fff1a8" stroke="#27342d" strokeWidth="5" />
            <path d="M86 269h565l-8 25H91l-5-25Z" fill="#d94e1f" stroke="#1c2921" strokeWidth="8" />
            <path d="M109 241h34m464 17h26" stroke="#f7edce" strokeWidth="6" strokeLinecap="round" />
            {/* side door lines and Jatoba badge */}
            <path d="M328 190v74m166-74v74m-166-17h165" stroke="#c3baa3" strokeWidth="5" />
            <rect x="377" y="204" width="72" height="34" rx="6" fill="#183923" />
            <path d="M390 228c8-14 19-14 26-1 6-13 17-13 24 1" stroke="#e4c76d" strokeWidth="4" strokeLinecap="round" />
            {/* rugged tires */}
            <g className="jeep-wheel" transform="translate(198 274)">
              <circle r="49" fill="#202622" stroke="#121815" strokeWidth="8" />
              <circle r="29" fill="#a9a28f" stroke="#ded5be" strokeWidth="6" />
              <circle r="10" fill="#4e5951" />
              <path d="M0-40v-8m28 36 7 4M28 14l7 5M0 40v8m-28-36-7 4m7-30-7-5" stroke="#565f56" strokeWidth="7" strokeLinecap="round" />
            </g>
            <g className="jeep-wheel" transform="translate(550 274)">
              <circle r="49" fill="#202622" stroke="#121815" strokeWidth="8" />
              <circle r="29" fill="#a9a28f" stroke="#ded5be" strokeWidth="6" />
              <circle r="10" fill="#4e5951" />
              <path d="M0-40v-8m28 36 7 4M28 14l7 5M0 40v8m-28-36-7 4m7-30-7-5" stroke="#565f56" strokeWidth="7" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      </div>

      <div className="intro-copy absolute inset-x-0 top-[11%] z-10 px-5 text-center">
        <div className="mx-auto inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-[#17261e]/75 px-3 py-2 text-left shadow-xl backdrop-blur-sm sm:gap-4 sm:px-4 sm:py-3">
          <img src="./favicon.svg" alt="" className="h-14 w-14 shrink-0 rounded-xl shadow-lg sm:h-16 sm:w-16" />
          <div className="leading-tight">
            <p className="text-sm font-extrabold tracking-tight text-white sm:text-lg">
              JATOBÁ <span className="text-[#F47B50]">EXPEDIÇÕES</span>
            </p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/70 sm:text-xs">
              Jalapão · TO
            </p>
          </div>
        </div>
        <h1 className="intro-title mt-4 text-4xl font-black uppercase leading-none tracking-[0.08em] text-white drop-shadow-lg sm:mt-5 sm:text-7xl">Jalapão</h1>
        <p className="intro-tagline mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/90 sm:text-base">Sinta a estrada. Viva o extraordinário.</p>
      </div>

      <div className="intro-bottom absolute inset-x-0 bottom-[5%] z-10 text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-white/75 sm:text-xs">Palmas · Tocantins · Brasil</p>
        <div className="mx-auto mt-3 h-1 w-40 overflow-hidden rounded-full bg-white/20">
          <span className="intro-progress block h-full rounded-full bg-[#e3b950]" />
        </div>
      </div>
    </div>
  );
}
