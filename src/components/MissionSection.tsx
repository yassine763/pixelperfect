import React from 'react';
import { Play } from 'lucide-react';
import { SITE_IMAGES } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

interface MissionSectionProps {
  onOpenVideo: () => void;
}

export const MissionSection: React.FC<MissionSectionProps> = ({ onOpenVideo }) => {
  return (
    <section id="mission" className="relative bg-white py-20 sm:py-28 overflow-hidden">
      {/* Subtle Architectural Grid Backdrop */}
      <div
        className="absolute inset-0 mission-grid-pattern opacity-80 pointer-events-none"
        style={{
          maskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, black 40%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 70% 70% at 50% 50%, black 40%, transparent 100%)',
        }}
      />

      <div className="relative max-w-[1220px] mx-auto px-5 sm:px-8">
        <div className="relative py-8 lg:py-16">
          {/* Top-Left Floating Circle: Solar Panels */}
          <div className="hidden md:block absolute -top-2 left-4 lg:left-12 w-24 h-24 lg:w-28 lg:h-28 rounded-full overflow-hidden shadow-md ring-4 ring-white">
            <ResilientImage
              src={SITE_IMAGES.aerialSolar}
              alt="Solar array gleaming in golden sunlight"
              className="w-full h-full object-cover object-left-top scale-110"
              fallbackTitle="Solar Park"
            />
          </div>

          {/* Top-Right Floating Card: Engineers in Front of Solar Field */}
          <div className="hidden md:block absolute -top-4 right-4 lg:right-10 w-28 h-36 lg:w-36 lg:h-44 rounded-2xl overflow-hidden shadow-md ring-4 ring-white bg-[#DCE5E0]">
            <img
              src={SITE_IMAGES.engineersLineup}
              alt="GeeVolt renewable energy engineers in safety helmets"
              referrerPolicy="no-referrer"
              className="absolute max-w-none pointer-events-none"
              style={{
                height: '148%',
                width: 'auto',
                top: '-15%',
                left: '50%',
                transform: 'translateX(-50.5%)',
              }}
            />
          </div>

          {/* Centered Mission Statement */}
          <div className="relative z-10 max-w-[660px] mx-auto text-center px-2">
            <h2
              className="font-display text-[#141F1A] font-semibold tracking-[-0.025em] leading-[1.22]"
              style={{
                fontSize: 'clamp(1.65rem, 3.1vw, 2.55rem)',
                textWrap: 'balance',
              }}
            >
              Our mission{' '}
              <span
                className="inline-flex items-center justify-center align-middle mx-0.5 -mt-1"
                aria-hidden="true"
              >
                <svg
                  width="34"
                  height="34"
                  viewBox="0 0 36 36"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-7 h-7 sm:w-8 sm:h-8 text-[#596962]"
                >
                  <circle cx="18" cy="18" r="14.5" stroke="currentColor" strokeWidth="1.5" />
                  <ellipse cx="18" cy="18" rx="6.5" ry="14.5" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M4.5 14H31.5M4.5 22H31.5" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </span>{' '}
              is to deliver innovative, eco-friendly solutions that support recycling and
              sustainable living.
            </h2>

            <p className="mt-4 max-w-[400px] mx-auto text-[13.5px] sm:text-[14.5px] leading-[1.6] text-[#5F6C65]">
              We believe in a future where style and sustainability coexist harmoniously.
            </p>

            <div className="mt-6">
              <a
                href="#innovation"
                className="inline-flex items-center justify-center rounded-full bg-[#EFE046] hover:bg-[#f6e85c] text-[#141F1A] text-[13px] font-semibold px-6 py-2.5 transition-all duration-150 shadow-sm active:scale-[0.98]"
              >
                About GeeVolt
              </a>
            </div>
          </div>

          {/* Bottom-Left Floating Card: Aerial Solar Forest */}
          <div className="hidden md:block mt-4 lg:mt-0 lg:absolute lg:bottom-0 lg:left-8 w-36 h-44 lg:w-44 lg:h-52 rounded-2xl overflow-hidden shadow-md ring-4 ring-white">
            <ResilientImage
              src={SITE_IMAGES.aerialSolar}
              alt="Aerial view of solar panels surrounded by green trees"
              className="w-full h-full object-cover object-right-bottom scale-115"
              fallbackTitle="Solar Forest"
            />
          </div>

          {/* Bottom-Right Floating Circle: Wind Turbine Video Trigger */}
          <button
            type="button"
            onClick={onOpenVideo}
            aria-label="Play GeeVolt sustainability overview film"
            className="hidden md:flex group absolute -bottom-2 right-6 lg:right-14 w-32 h-32 lg:w-36 lg:h-36 rounded-full overflow-hidden shadow-md ring-4 ring-white items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141F1A]"
          >
            <ResilientImage
              src={SITE_IMAGES.ecoFarm}
              alt="Wind turbines standing on green hill"
              className="w-full h-full object-cover object-[42%_28%] scale-125 transition-transform duration-300 group-hover:scale-135"
              fallbackTitle="Wind Power Film"
            />
            <span className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
            <span className="relative z-10 w-10 h-10 rounded-full bg-white/30 backdrop-blur-md border border-white/60 flex items-center justify-center text-white transition-transform duration-200 group-hover:scale-110">
              <Play className="w-4 h-4 fill-white ml-0.5" aria-hidden="true" />
            </span>
          </button>

          {/* Mobile Compact Media Row */}
          <div className="grid grid-cols-2 gap-3 mt-10 md:hidden">
            <div className="rounded-2xl overflow-hidden aspect-[4/3] shadow-sm">
              <ResilientImage
                src={SITE_IMAGES.aerialSolar}
                alt="Aerial view of solar panels surrounded by green trees"
                className="w-full h-full object-cover"
              />
            </div>
            <button
              type="button"
              onClick={onOpenVideo}
              aria-label="Play GeeVolt sustainability overview film"
              className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-sm flex items-center justify-center cursor-pointer"
            >
              <ResilientImage
                src={SITE_IMAGES.ecoFarm}
                alt="Wind turbines standing on green hill"
                className="w-full h-full object-cover"
              />
              <span className="absolute inset-0 bg-black/25" />
              <span className="relative z-10 w-10 h-10 rounded-full bg-white/30 backdrop-blur-md border border-white/60 flex items-center justify-center text-white">
                <Play className="w-4 h-4 fill-white ml-0.5" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
