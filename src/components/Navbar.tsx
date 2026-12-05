import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  churchName: string;
  onOpenNewcomer: () => void;
}

const NAV_LINKS = [
  { label: '교회소개', href: '#about' },
  { label: '예배안내', href: '#worship' },
  { label: '말씀·소식', href: '#sermon' },
  { label: '오시는 길', href: '#location' },
];

export function Navbar({ churchName, onOpenNewcomer }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-alabaster/95 backdrop-blur-sm border-b border-hairline">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-serif text-xl font-bold tracking-tight text-ink whitespace-nowrap shrink-0"
        >
          {churchName}
        </a>

        <nav aria-label="주요 메뉴" className="hidden md:flex items-center gap-8 text-sm font-medium text-ink-muted">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-ink underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenNewcomer}
            className="hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-medium text-white bg-sacred hover:bg-sacred-hover rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            새가족 안내
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-ink hover:bg-stone-warm rounded-md transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-hairline bg-alabaster px-6 py-4">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-sm font-medium text-ink border-b border-hairline/70 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenNewcomer();
              }}
              className="mt-3 w-full py-3 px-4 text-sm font-medium text-white bg-sacred hover:bg-sacred-hover rounded-md transition-colors cursor-pointer"
            >
              새가족 안내
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
