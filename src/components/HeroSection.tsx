import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SITE_IMAGES } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenQuote: (context?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenQuote }) => {
  return (
    <section
      id="hero"
      className="relative min-h-[700px] lg:min-h-[760px] flex flex-col justify-between overflow-hidden bg-[#23322D]"
    >
      {/* Background Wind Turbine Landscape */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <ResilientImage
          src={SITE_IMAGES.heroWind}
          alt="Wind turbines across misty green rolling hills"
          className="w-full h-full object-cover object-[center_42%]"
          fallbackTitle="GeeVolt Clean Energy Landscape"
        />
        {/* Measured scrim matching misty slate sky transitioning into deep forest green */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(61,76,89,0.52) 0%, rgba(56,69,74,0.34) 42%, rgba(20,33,24,0.68) 78%, rgba(16,28,20,0.92) 100%)',
          }}
        />
      </div>

      {/* Main Centered Hero Copy */}
      <div className="relative z-10 max-w-[1220px] w-full mx-auto px-5 sm:px-8 pt-28 md:pt-36 pb-12 text-center flex-1 flex flex-col items-center justify-center">
        <h1
          className="font-display text-white font-semibold tracking-[-0.025em] leading-[1.12] max-w-[780px] mx-auto"
          style={{
            fontSize: 'clamp(2.25rem, 4.3vw, 3.5rem)',
            textWrap: 'balance',
          }}
        >
          Green solutions and recycling for a sustainable, eco-friendly future.
        </h1>

        <p className="mt-5 max-w-[540px] mx-auto text-[14.5px] sm:text-[15.5px] leading-[1.6] text-white/85 font-normal">
          From cutting-edge green designs to recycling programs, we&apos;re dedicated to
          transforming the world with every eco-friendly product
        </p>

        <div className="mt-7">
          <button
            type="button"
            onClick={() => onOpenQuote('Get Started — Clean Energy Plan')}
            className="group inline-flex items-center gap-3 rounded-full bg-[#EFE046] hover:bg-[#f7e963] text-[#141F1A] pl-6 pr-2 py-2 text-[13.5px] font-semibold transition-all duration-200 shadow-lg shadow-black/15 cursor-pointer active:scale-[0.98]"
          >
            <span className="whitespace-nowrap">Get Started</span>
            <span className="w-7 h-7 rounded-full bg-[#141F1A] text-white inline-flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>

      {/* Bottom 3-Card Glassmorphic Feature Strip */}
      <div className="relative z-10 max-w-[1220px] w-full mx-auto px-5 sm:px-8 pb-7 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Left Wide Feature Card */}
          <div className="lg:col-span-6 rounded-2xl bg-[#19241D]/72 backdrop-blur-md border border-white/12 p-3.5 sm:p-4 flex flex-col sm:flex-row items-stretch gap-4">
            <div className="sm:w-[175px] h-[140px] sm:h-auto shrink-0 rounded-xl overflow-hidden">
              <ResilientImage
                src={SITE_IMAGES.aerialSolar}
                alt="Aerial view of solar panel eco-campus nestled in forest"
                className="w-full h-full object-cover"
                fallbackTitle="Eco-Campus Solar Park"
              />
            </div>
            <div className="flex flex-col justify-between py-1">
              <div>
                <h2 className="font-display text-white text-[20px] sm:text-[22px] font-semibold leading-[1.2] tracking-tight">
                  Where Sustainability meets Style.
                </h2>
                <p className="mt-2 text-[12.5px] leading-[1.55] text-white/75">
                  With green designs and recycling, we&apos;re making the world eco-friendly.
                </p>
              </div>
              <a
                href="#services"
                className="mt-3 inline-block text-[12px] font-medium text-white underline underline-offset-4 decoration-white/60 hover:text-[#EFE046] hover:decoration-[#EFE046] transition-colors w-fit"
              >
                Discover Our Services
              </a>
            </div>
          </div>

          {/* Middle Compact Metric Card */}
          <div className="lg:col-span-2 rounded-2xl bg-[#19241D]/72 backdrop-blur-md border border-white/12 p-5 flex flex-col items-center justify-center text-center">
            <div className="flex items-center justify-center -space-x-2.5 mb-3">
              {[25, 41.5, 59].map((cropX, idx) => (
                <div
                  key={cropX}
                  className="relative w-9 h-9 rounded-full overflow-hidden ring-2 ring-[#1F2D24] bg-[#2B3E33]"
                >
                  <img
                    src={SITE_IMAGES.engineersLineup}
                    alt={`GeeVolt customer representative ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    className="absolute max-w-none pointer-events-none"
                    style={{
                      height: '300%',
                      width: 'auto',
                      top: '-44%',
                      left: '50%',
                      transform: `translateX(-${cropX}%)`,
                    }}
                  />
                </div>
              ))}
            </div>
            <div className="font-display text-white text-[26px] font-semibold leading-none tracking-tight tabular-nums">
              10M+
            </div>
            <div className="mt-1.5 text-[12px] text-white/75 font-medium">Customers</div>
          </div>

          {/* Right Solar Panel Efficiency Card */}
          <div className="lg:col-span-4 rounded-2xl bg-[#19241D]/72 backdrop-blur-md border border-white/12 p-5 flex flex-col justify-between">
            <div className="mb-3">
              {/* Clean eco tree-canopy crest matching screenshot */}
              <svg
                width="36"
                height="26"
                viewBox="0 0 36 26"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M6 21C4 16 7 9 13 7C14.5 3.5 19.5 2 23 4.5C27.5 4 32 8 31 14C33 17 30.5 21 26.5 21H6Z"
                  fill="#B4D455"
                />
                <path
                  d="M18 24V12M18 17L13 13M18 15L23 11.5"
                  stroke="#1B2A20"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div>
              <h2 className="font-display text-white text-[18px] font-semibold tracking-tight">
                Efficient solar panels
              </h2>
              <p className="mt-1.5 text-[12px] leading-[1.55] text-white/75">
                Our solar panels deliver maximum efficiency, ensuring you get the most out of every
                ray of sunshine.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
