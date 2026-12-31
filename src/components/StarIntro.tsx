'use client';

import { useEffect, useRef, useState } from 'react';

interface StarIntroProps {
  children: React.ReactNode;
  nextSectionId?: string;
}

export default function StarIntro({
  children,
  nextSectionId = 'main-content',
}: StarIntroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const maxScroll = Math.max(
        heroRef.current.offsetHeight - window.innerHeight,
        1
      );
      const p = Math.min(Math.max(-rect.top / maxScroll, 0), 1);
      setProgress(p);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const maskScale = 1 + Math.pow(progress, 2.2) * 28;
  const maskOpacity =
    progress > 0.85 ? Math.max(0, 1 - (progress - 0.85) / 0.15) : 1;
  const arrowOpacity = Math.max(0, 1 - progress * 4);

  return (
    <section ref={heroRef} className="relative h-[220vh] w-full">
      <div className="sticky top-0 h-svh w-full overflow-hidden">
        {/* Contenido que queda detrás de la máscara (la nueva web) */}
        <div className="absolute inset-0 h-full w-full">{children}</div>

        {/* Máscara SVG con corte glitch */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          style={{ opacity: maskOpacity }}
        >
          <svg
            viewBox="-500 -500 1000 1000"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full"
            style={{
              transform: `scale(${maskScale})`,
              transformOrigin: '50% 50%',
              willChange: 'transform',
            }}
          >
            <path
              fillRule="evenodd"
              d="M-5000 -5000 H5000 V5000 H-5000 Z M-190 -150 H95 V-105 H-190 Z M-110 -105 H195 V-55 H-110 Z M-230 -55 H60 V-5 H-230 Z M-65 -5 H225 V45 H-65 Z M-175 45 H140 V95 H-175 Z M-80 95 H185 V140 H-80 Z M-210 140 H45 V175 H-210 Z"
              fill="#0a0a0c"
            />
          </svg>
        </div>

        {/* Flecha inferior para hacer scroll */}
        <a
          href={`#${nextSectionId}`}
          aria-label="Scroll to next section"
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-[#fb7185] transition-opacity duration-200 animate-pulse"
          style={{ opacity: arrowOpacity }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-9 w-9"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </a>
      </div>
    </section>
  );
}
