import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/siteContent';

interface HeaderProps {
  onOpenQuote: (context?: string) => void;
}

export const GeeVoltLogo: React.FC<{ dark?: boolean }> = ({ dark = false }) => (
  <a
    href="#hero"
    className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFE046] rounded-md px-1 py-0.5 ${
      dark ? 'text-[#141F1A]' : 'text-white'
    }`}
  >
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="12" cy="12" r="10.5" stroke="#EFE046" strokeWidth="1.75" />
      <path
        d="M12 5.5C15.5 5.5 18 8.2 18 11.5C18 13.7 16.3 15.5 14 15.5H11.5M12 18.5C8.5 18.5 6 15.8 6 12.5C6 10.3 7.7 8.5 10 8.5H12.5"
        stroke="#EFE046"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="1.5" fill="#EFE046" />
    </svg>
    <span className="font-display text-[17px] font-semibold tracking-tight">GeeVolt</span>
  </a>
);

export const Header: React.FC<HeaderProps> = ({ onOpenQuote }) => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#1D2B24]/92 backdrop-blur-md border-b border-white/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 h-16 md:h-[74px] flex items-center justify-between gap-8">
        <GeeVoltLogo />

        <nav
          ref={navRef}
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const hasDropdown = Boolean(item.dropdown?.length);
            const isOpen = openDropdown === item.label;

            if (!hasDropdown) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-[13.5px] font-medium text-white/90 hover:text-[#EFE046] transition-colors whitespace-nowrap shrink-0 py-1.5"
                >
                  {item.label}
                </a>
              );
            }

            return (
              <div key={item.label} className="relative">
                <button
                  type="button"
                  onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                  aria-expanded={isOpen}
                  className="inline-flex items-center gap-1 text-[13.5px] font-medium text-white/90 hover:text-[#EFE046] transition-colors whitespace-nowrap shrink-0 py-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFE046] rounded"
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#EFE046]' : 'text-white/70'
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="absolute left-0 top-full mt-2 w-64 rounded-2xl bg-[#16221C]/95 backdrop-blur-lg border border-white/12 shadow-xl p-2 z-50">
                    {item.dropdown!.map((sub) => (
                      <a
                        key={sub.label}
                        href={sub.href}
                        onClick={() => setOpenDropdown(null)}
                        className="block rounded-xl px-3.5 py-2.5 hover:bg-white/10 transition-colors"
                      >
                        <div className="text-[13px] font-medium text-white">{sub.label}</div>
                        <div className="text-[11.5px] text-white/65 mt-0.5">{sub.description}</div>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenQuote('General Sustainability Inquiry')}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#EFE046] hover:bg-[#f6e962] active:scale-[0.98] text-[#141F1A] text-[12.5px] font-semibold px-4 py-2 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
          >
            Let&apos;s Safe The World
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#16221C]/98 backdrop-blur-lg border-t border-white/10 px-6 py-5 space-y-3">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-white/90 hover:text-[#EFE046] border-b border-white/8"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenQuote('Mobile Sustainability Inquiry');
            }}
            className="w-full mt-2 rounded-full bg-[#EFE046] text-[#141F1A] text-sm font-semibold py-2.5 px-5 cursor-pointer"
          >
            Let&apos;s Safe The World
          </button>
        </div>
      )}
    </header>
  );
};
