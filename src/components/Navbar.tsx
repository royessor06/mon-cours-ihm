import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type NavSection = 'parcours' | 'video' | 'seances' | 'atelier' | 'memo' | 'quiz';

interface NavbarProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
}

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'parcours', label: 'Parcours' },
  { id: 'video', label: 'Vidéo' },
  { id: 'seances', label: 'Séances' },
  { id: 'atelier', label: 'Atelier' },
  { id: 'memo', label: 'Mémo' },
];

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (section: NavSection) => {
    onNavigate(section);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#cfd8d4] bg-[#f3f6f4]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#parcours"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('parcours');
          }}
          className="flex shrink-0 items-baseline gap-2 whitespace-nowrap font-bold tracking-tight text-[#0f2f28]"
        >
          <span className="font-[Bricolage_Grotesque] text-xl font-extrabold">IHM</span>
          <span className="text-sm font-medium text-[#4d5f58]">· Master 1</span>
        </a>

        {/* Zone 2: Horizontal Single-Line Navigation */}
        <nav aria-label="Navigation principale" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(item.id);
                }}
                aria-current={active ? 'page' : undefined}
                className={`whitespace-nowrap border-b-2 py-1 text-sm font-semibold transition-colors ${
                  active
                    ? 'border-[#0f2f28] text-[#0f2f28]'
                    : 'border-transparent text-[#4d5f58] hover:text-[#14231e]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleSelect('quiz')}
            className={`hidden min-h-[40px] shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-bold transition-colors md:inline-flex md:items-center ${
              activeSection === 'quiz'
                ? 'bg-[#0f2f28] text-[#f2c14e]'
                : 'bg-[#14532d] text-white hover:bg-[#0f2f28]'
            }`}
          >
            S’entraîner
          </button>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#cfd8d4] bg-white text-[#14231e] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#cfd8d4] bg-white px-4 py-3 md:hidden">
          <nav aria-label="Menu mobile" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-left text-sm font-semibold ${
                    active ? 'bg-[#eef3f0] text-[#0f2f28]' : 'text-[#4d5f58] hover:bg-[#f3f6f4]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelect('quiz')}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-[#14532d] px-4 text-sm font-bold text-white"
            >
              S’entraîner
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
