import { Reveal } from './reveal';

export function Footer() {
  return (
    <footer
      className="px-6 md:px-8 max-w-[1440px] mx-auto py-8"
      style={{ borderTop: '1px solid #111827' }}
    >
      <Reveal delay={0.05}>
        <p className="text-[11px] text-[#4a5270] text-center tracking-wide">
          © 2026 John Rey Billones — Built with intention.
        </p>
      </Reveal>
    </footer>
  );
}
