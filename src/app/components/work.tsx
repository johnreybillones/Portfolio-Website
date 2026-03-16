import { useRef, useCallback } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Reveal } from './reveal';

export function Work() {
  const projects = [
    {
      title: 'TechGap',
      url: 'techgap.vercel.app',
      description: 'A platform connecting tech enthusiasts with learning resources and project opportunities.',
      tags: ['React.js', 'FastAPI', 'Supabase', 'Tailwind CSS', 'Recharts'],
      thumbnail: 'https://images.unsplash.com/photo-1643398899826-2fca1e015fad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwcGxhdGZvcm0lMjBkYXNoYm9hcmQlMjBkYXJrfGVufDF8fHx8MTc3MzY1NzQxNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      title: 'AGrain',
      url: 'agrain.vercel.app',
      description: 'Progressive web app for agricultural data management with offline-first capabilities.',
      tags: ['React.js', 'PWA', 'IndexedDB', 'Tailwind CSS'],
      thumbnail: 'https://images.unsplash.com/photo-1651392044589-dd12d89e9ccd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyZSUyMHRlY2hub2xvZ3klMjBhcHAlMjBncmVlbnxlbnwxfHx8fDE3NzM2NTc0MTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      title: 'Digital DTR Tracker',
      url: 'Google Sheets',
      description: 'Automated daily time record system leveraging Google Sheets and Apps Script for seamless attendance tracking.',
      tags: ['Google Sheets', 'Apps Script'],
      thumbnail: 'https://images.unsplash.com/photo-1752912064335-582974c38b3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwdGltZSUyMHRyYWNraW5nJTIwYXR0ZW5kYW5jZXxlbnwxfHx8fDE3NzM2NTc0MTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      title: 'n8n YouTube × Notion Pipeline',
      url: 'Freelance 2026',
      description: 'Custom automation workflow syncing YouTube analytics to Notion databases for content creators.',
      tags: ['n8n', 'YouTube API', 'Notion API'],
      thumbnail: 'https://images.unsplash.com/photo-1505695715220-3a366d958259?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3V0dWJlJTIwYXV0b21hdGlvbiUyMHdvcmtmbG93JTIwcGlwZWxpbmV8ZW58MXx8fHwxNzczNjU3NDE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
  ];

  return (
    <div className="px-6 md:px-8 max-w-[1440px] mx-auto py-24 md:py-32">
      <div className="w-full">
        <Reveal delay={0.05}>
          <div className="text-[10px] uppercase tracking-[0.2em] text-[#4a5270] mb-3">
            Projects
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="text-[36px] md:text-[42px] font-bold mb-12 text-[#e8eaf0]">Work</h2>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={0.12 + i * 0.07}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

interface Project {
  title: string;
  url: string;
  description: string;
  tags: string[];
  thumbnail: string;
}

function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--glow-x', `${x}px`);
    card.style.setProperty('--glow-y', `${y}px`);
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="relative bg-[#080d1a] border border-[#111827] rounded-[12px] overflow-hidden hover:border-[#00d4ff]/40 transition-all duration-300 group"
      style={{ boxShadow: 'none' }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = '0 0 30px rgba(0,212,255,0.15)';
        (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-5px)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
        (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
      }}
    >
      {/* Cursor-tracking radial glow */}
      <div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        style={{
          background: 'radial-gradient(300px circle at var(--glow-x, 50%) var(--glow-y, 50%), rgba(0,212,255,0.06), transparent 70%)',
        }}
      />

      {/* Thumbnail — 140px dark */}
      <div className="h-[140px] w-full overflow-hidden relative">
        <ImageWithFallback
          src={project.thumbnail}
          alt={project.title}
          className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080d1a] via-[#080d1a]/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-5 md:p-6 relative z-10">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-[17px] md:text-[19px] font-bold text-[#e8eaf0]">{project.title}</h3>
          <ArrowUpRight size={16} className="text-[#4a5270] group-hover:text-[#00d4ff] transition-colors flex-shrink-0" />
        </div>
        <div className="text-[11px] text-[#00d4ff] mb-3 opacity-70">{project.url}</div>
        <p className="text-[13px] md:text-[14px] text-[#7a8099] mb-4 leading-relaxed">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] text-[#00d4ff] border border-[#00d4ff]/30 px-2 py-[3px] rounded-[4px]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
