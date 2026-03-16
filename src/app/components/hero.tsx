import { useEffect, useState } from 'react';
import { Mail, Github, Linkedin } from 'lucide-react';
import { Reveal } from './reveal';

export function Hero() {
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);
    return () => clearInterval(interval);
  }, []);

  const iconLinks = [
    { icon: Mail, href: 'mailto:bjf0073@dlsud.edu.ph', label: 'Email' },
    { icon: Github, href: 'https://github.com/johnreybillones', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/john-rey-billones-263874376', label: 'LinkedIn' },
  ];

  return (
    <div className="min-h-screen flex items-center px-6 md:px-8 max-w-[1440px] mx-auto relative">
      <div className="max-w-3xl">
        <Reveal delay={0.05}>
          <h1 className="text-[48px] md:text-[82px] font-bold leading-[1.05] mb-6">
            <span
              style={{
                background: 'linear-gradient(135deg, #ffffff 30%, #00d4ff 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              John Rey
            </span>
            <br />
            <span className="text-[#e8eaf0]">Billones</span>
          </h1>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="text-[15px] md:text-[17px] text-[#00d4ff] mb-4">
            Frontend Developer & Automation Engineer
          </p>
        </Reveal>

        <Reveal delay={0.18}>
          <p className="text-[14px] md:text-[16px] text-[#7a8099] mb-8">
            I build fast, beautiful interfaces and smarter workflows.
            <span
              className={`inline-block w-[2px] h-[18px] bg-[#00d4ff] ml-1 transition-opacity duration-100 ${
                showCursor ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                verticalAlign: 'middle',
                boxShadow: showCursor ? '0 0 8px rgba(0,212,255,0.6)' : 'none',
              }}
            />
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="flex flex-col sm:flex-row gap-3">
            {iconLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="group w-[42px] h-[42px] flex items-center justify-center rounded-[10px] bg-[#080d1a] border border-[#111827] hover:border-[#00d4ff] transition-all duration-300 hover:-translate-y-0.5"
                style={{ boxShadow: 'none' }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 0 16px rgba(0,212,255,0.2)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = 'none';
                }}
                aria-label={link.label}
              >
                <link.icon
                  size={18}
                  className="text-[#4a5270] group-hover:text-[#00d4ff] transition-colors duration-300"
                />
              </a>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Scroll indicator — hidden on mobile */}
      <Reveal delay={0.35} className="absolute bottom-12 left-6 md:left-8 hidden md:block">
        <div className="text-[12px] text-[#4a5270] animate-bounce">
          scroll ↓
        </div>
      </Reveal>
    </div>
  );
}
