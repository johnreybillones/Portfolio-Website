import { useRef, useCallback } from 'react';
import { Reveal } from './reveal';

export function About() {
  const stats = [
    { label: 'GPA', value: '3.87', subtext: 'out of 4.0' },
    { label: 'School', value: 'DLSU-D', subtext: 'Dasmariñas, Cavite' },
    { label: 'Degree', value: 'BS Comp Sci', subtext: 'Intelligent Systems' },
    { label: 'Status', value: 'Available', subtext: 'for hire', isPulsing: true },
  ];

  return (
    <div className="px-6 md:px-8 max-w-[1440px] mx-auto py-24 md:py-32">
      <div className="w-full grid md:grid-cols-2 gap-12 md:gap-16 items-start">
        {/* Left: About text */}
        <div>
          <Reveal delay={0.05}>
            <div className="text-[10px] uppercase tracking-[0.2em] text-[#4a5270] mb-3">
              About Me
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-[36px] md:text-[42px] font-bold mb-6 text-[#e8eaf0]">
              About Me
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="text-[#7a8099] leading-[1.8] text-[14px] md:text-[15px]">
              I'm a Computer Science student at De La Salle University-Dasmariñas specializing in Intelligent Systems.
              I'm passionate about crafting intuitive user experiences and automating workflows to solve real-world problems.
              With expertise in React, TypeScript, and automation tools like n8n, I build solutions that are both functional and elegant.
              Currently seeking opportunities to contribute to impactful projects.
            </p>
          </Reveal>
        </div>

        {/* Right: Stats grid */}
        <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-3">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={0.08 + i * 0.07}>
              <StatCard stat={stat} />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({ stat }: { stat: { label: string; value: string; subtext: string; isPulsing?: boolean } }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    card.style.setProperty('--glow-x', `${x}px`);
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="relative bg-[#080d1a] border border-[#111827] rounded-[10px] p-5 md:p-6 hover:border-[#00d4ff]/40 transition-all duration-300 overflow-hidden group"
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = '0 0 24px rgba(0,212,255,0.12)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
      }}
    >
      {/* Top radial glow on hover */}
      <div
        className="absolute top-0 left-0 right-0 h-[60px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: 'radial-gradient(ellipse at var(--glow-x, 50%) 0%, rgba(0,212,255,0.08), transparent 70%)',
        }}
      />
      <div className="relative z-10">
        <div className="text-[10px] uppercase tracking-[0.18em] text-[#4a5270] mb-2">
          {stat.label}
        </div>
        <div className="text-[22px] md:text-[24px] font-bold text-[#00d4ff] mb-1 flex items-center gap-2">
          {stat.isPulsing && (
            <span
              className="w-2 h-2 bg-[#00d4ff] rounded-full animate-pulse"
              style={{ boxShadow: '0 0 8px rgba(0,212,255,0.6)' }}
            />
          )}
          {stat.value}
        </div>
        <div className="text-[11px] text-[#4a5270]">
          {stat.subtext}
        </div>
      </div>
    </div>
  );
}
