import { useEffect, useState } from 'react';

interface NavbarProps {
  scrollProgress: number;
}

export function Navbar({ scrollProgress }: NavbarProps) {
  const [activeSection, setActiveSection] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'work', 'stack', 'contact'];
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 100) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMenuOpen(false);
    }
  };

  const navLinks = [
    { id: 'about', label: 'About' },
    { id: 'work', label: 'Work' },
    { id: 'stack', label: 'Stack' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          backgroundColor: 'rgba(3, 5, 15, 0.9)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(0, 212, 255, 0.08)',
        }}
      >
        <div className="h-[60px] max-w-[1440px] mx-auto px-6 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('hero')}
            className="font-bold text-[17px] text-[#e8eaf0] hover:opacity-80 transition-opacity"
          >
            JR<span className="text-[#00d4ff]" style={{ textShadow: '0 0 8px rgba(0,212,255,0.4)' }}>.</span>Billones
          </button>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`relative text-[11px] uppercase tracking-[0.12em] transition-colors group ${
                  activeSection === link.id ? 'text-[#00d4ff]' : 'text-[#4a5270] hover:text-[#00d4ff]'
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-[-4px] left-0 h-[1px] bg-[#00d4ff] transition-all duration-300 ease-out ${
                    activeSection === link.id ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Hamburger button (mobile/tablet) */}
          <button
            className="md:hidden w-6 h-5 relative flex flex-col justify-between"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className="block w-full h-[2px] bg-[#e8eaf0] transition-all duration-300 origin-center"
              style={{
                transform: menuOpen ? 'translateY(9px) rotate(45deg)' : 'none',
              }}
            />
            <span
              className="block w-full h-[2px] bg-[#e8eaf0] transition-all duration-300"
              style={{ opacity: menuOpen ? 0 : 1 }}
            />
            <span
              className="block w-full h-[2px] bg-[#e8eaf0] transition-all duration-300 origin-center"
              style={{
                transform: menuOpen ? 'translateY(-9px) rotate(-45deg)' : 'none',
              }}
            />
          </button>
        </div>

        {/* Mobile slide-down menu */}
        <div
          className="md:hidden overflow-hidden transition-all duration-300 ease-in-out"
          style={{
            maxHeight: menuOpen ? '300px' : '0px',
            backgroundColor: 'rgba(3, 5, 15, 0.96)',
            backdropFilter: 'blur(16px)',
            borderTop: menuOpen ? '1px solid rgba(0,212,255,0.06)' : 'none',
          }}
        >
          <div className="px-6 py-4 space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`block w-full text-left py-3 text-[14px] transition-colors ${
                  activeSection === link.id ? 'text-[#00d4ff]' : 'text-[#4a5270] hover:text-[#00d4ff]'
                }`}
              >
                <span className="text-[#00d4ff] opacity-40">// </span>
                {link.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Progress line fixed at top:60px, separate from nav */}
      <div
        className="fixed top-[60px] left-0 h-[1px] z-50 transition-all duration-150"
        style={{
          width: `${scrollProgress}%`,
          backgroundColor: 'rgba(0, 212, 255, 0.5)',
        }}
      />
    </>
  );
}
