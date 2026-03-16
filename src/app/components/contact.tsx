import { useState } from 'react';
import { Mail, Github, Linkedin } from 'lucide-react';
import { Reveal } from './reveal';

export function Contact() {
  const iconLinks = [
    { icon: Mail, href: 'mailto:bjf0073@dlsud.edu.ph', label: 'Email' },
    { icon: Github, href: 'https://github.com/johnreybillones', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/john-rey-billones-263874376', label: 'LinkedIn' },
  ];

  return (
    <div className="flex flex-col items-center justify-center px-6 md:px-8 max-w-[1440px] mx-auto py-24 md:py-32">
      <Reveal delay={0.05}>
        <div className="text-[10px] uppercase tracking-[0.2em] text-[#4a5270] mb-3 text-center">
          Contact
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <h2
          className="text-[32px] md:text-[56px] font-bold mb-4 text-[#e8eaf0] text-center"
          style={{ textShadow: '0 0 40px rgba(0, 212, 255, 0.12)' }}
        >
          Let's build something.
        </h2>
      </Reveal>
      <Reveal delay={0.16}>
        <p className="text-[14px] md:text-[16px] text-[#7a8099] mb-10 text-center">
          Open to frontend roles, freelance projects, and collabs.
        </p>
      </Reveal>

      <Reveal delay={0.22}>
        <div className="flex items-center gap-4 mb-20">
          {iconLinks.map((link) => (
            <IconButton key={link.label} link={link} />
          ))}
        </div>
      </Reveal>
    </div>
  );
}

function IconButton({
  link,
}: {
  link: { icon: React.ComponentType<{ size?: number; className?: string }>; href: string; label: string };
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="relative">
      {/* Tooltip */}
      <div
        className="absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-[6px] text-[10px] text-[#00d4ff] whitespace-nowrap pointer-events-none transition-all duration-200"
        style={{
          backgroundColor: 'rgba(8, 13, 26, 0.95)',
          border: '1px solid rgba(0, 212, 255, 0.15)',
          opacity: hovered ? 1 : 0,
          transform: `translate(-50%, ${hovered ? '0' : '4px'})`,
        }}
      >
        {link.label}
      </div>

      <a
        href={link.href}
        target={link.href.startsWith('http') ? '_blank' : undefined}
        rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
        className="group w-[48px] h-[48px] flex items-center justify-center rounded-[12px] bg-[#080d1a] border border-[#111827] hover:border-[#00d4ff] transition-all duration-300"
        style={{ boxShadow: 'none' }}
        onMouseEnter={(e) => {
          setHovered(true);
          (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 0 20px rgba(0,212,255,0.2)';
          (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-3px)';
        }}
        onMouseLeave={(e) => {
          setHovered(false);
          (e.currentTarget as HTMLAnchorElement).style.boxShadow = 'none';
          (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
        }}
        aria-label={link.label}
      >
        <link.icon
          size={20}
          className="text-[#4a5270] group-hover:text-[#00d4ff] transition-colors duration-300"
        />
      </a>
    </div>
  );
}
