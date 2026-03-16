import { Reveal } from './reveal';

export function Stack() {
  const techStack = [
    {
      category: 'Frontend',
      items: ['React.js', 'Tailwind CSS', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
    },
    {
      category: 'Backend',
      items: ['Node.js', 'Express.js', 'FastAPI'],
    },
    {
      category: 'Database',
      items: ['Supabase', 'PostgreSQL', 'MySQL'],
    },
    {
      category: 'Tools & Automation',
      items: ['n8n', 'Zapier', 'Make', 'Notion', 'Git', 'GitHub', 'Figma', 'Sheets'],
    },
  ];

  return (
    <div className="px-6 md:px-8 max-w-[1440px] mx-auto py-24 md:py-32">
      <div className="w-full max-w-4xl">
        <Reveal delay={0.05}>
          <div className="text-[10px] uppercase tracking-[0.2em] text-[#4a5270] mb-3">
            Technologies
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="text-[36px] md:text-[42px] font-bold mb-12 text-[#e8eaf0]">Stack</h2>
        </Reveal>

        <div className="space-y-10">
          {techStack.map((section, si) => (
            <Reveal key={section.category} delay={0.12 + si * 0.08}>
              <div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#4a5270] mb-4">
                  {section.category}
                </div>
                <div className="flex flex-wrap gap-3">
                  {section.items.map((item) => (
                    <span
                      key={item}
                      className="text-[13px] md:text-[14px] px-4 py-2 rounded-[6px] border bg-[#080d1a] text-[#7a8099] border-[#111827] hover:border-[#00d4ff] hover:text-[#00d4ff] transition-all duration-300"
                      style={{ boxShadow: 'none' }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLSpanElement).style.boxShadow = '0 0 14px rgba(0,212,255,0.12)';
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLSpanElement).style.boxShadow = 'none';
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
