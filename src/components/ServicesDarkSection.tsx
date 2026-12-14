import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICE_CARDS, SITE_IMAGES } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

interface ServicesDarkSectionProps {
  onOpenQuote: (context?: string) => void;
}

export const ServicesDarkSection: React.FC<ServicesDarkSectionProps> = ({ onOpenQuote }) => {
  const [selectedId, setSelectedId] = useState<string>('recycling-systems');

  return (
    <section id="services" className="relative overflow-hidden bg-[#0F1B14] py-20 sm:py-24">
      {/* Dark Atmospheric Wind Turbine Background */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <ResilientImage
          src={SITE_IMAGES.heroWind}
          alt="Wind turbines silhouetted across dark green hills at dusk"
          className="w-full h-full object-cover object-center opacity-55"
          fallbackTitle="GeeVolt Renewable Solutions"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(14,24,18,0.72) 0%, rgba(16,28,20,0.58) 50%, rgba(10,19,13,0.92) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1220px] mx-auto px-5 sm:px-8">
        {/* Top Header Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6">
            <h2
              className="font-display text-white font-semibold tracking-[-0.025em] leading-[1.15] max-w-[440px]"
              style={{
                fontSize: 'clamp(1.9rem, 3.2vw, 2.75rem)',
                textWrap: 'balance',
              }}
            >
              Green{' '}
              <span className="inline-flex items-center justify-center align-middle mx-0.5 -mt-1">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M16 4C18.8 4 20.5 6.8 18.8 10.6C22.6 8.9 25.5 10.6 25.5 13.5C25.5 16.3 22.7 17.8 19.2 16.4C22.6 18.3 22.8 21.8 20.2 23.6C17.8 25.2 15.2 23.8 14.8 20.2C12.2 23.4 8.6 22.8 7.5 19.9C6.5 17.2 8.4 14.8 12.1 14.8C8.6 13.1 7.8 9.6 10.1 7.6C12.2 5.7 14.5 6.6 16 9.8C15.5 6.3 14.2 4 16 4Z"
                    fill="#B7D957"
                  />
                </svg>
              </span>{' '}
              solutions for a sustainable future.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <p className="text-[13.5px] sm:text-[14.5px] leading-[1.6] text-white/80">
              At GeeVolt, our mission is to lead the way in sustainability through a range of
              innovative solutions designed to protect our planet.
            </p>
            <button
              type="button"
              onClick={() => onOpenQuote('Services Overview Request')}
              className="mt-5 inline-flex items-center justify-center rounded-full bg-[#EFE046] hover:bg-[#f6e85c] text-[#141F1A] text-[13px] font-semibold px-6 py-2.5 transition-all duration-150 cursor-pointer active:scale-[0.98]"
            >
              Our Services
            </button>
          </div>
        </div>

        {/* 3 Dark Glassmorphic Service Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {SERVICE_CARDS.map((card) => {
            const isSelected = selectedId === card.id;
            return (
              <div
                key={card.id}
                onMouseEnter={() => setSelectedId(card.id)}
                className={`rounded-2xl p-4 sm:p-5 flex items-stretch justify-between gap-3.5 transition-all duration-200 backdrop-blur-md border ${
                  isSelected
                    ? 'bg-[#1D2B23]/85 border-white/25'
                    : 'bg-[#16211B]/72 border-white/12 hover:border-white/22'
                }`}
              >
                <div className="flex flex-col justify-between min-w-0 flex-1 py-0.5">
                  <div>
                    <h3 className="font-display text-white text-[16px] sm:text-[17px] font-semibold leading-[1.25] tracking-tight">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-[11.5px] leading-[1.55] text-white/68">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => onOpenQuote(card.title)}
                      className={`inline-flex items-center gap-2 rounded-full pl-3.5 pr-1.5 py-1.5 text-[11.5px] font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap ${
                        isSelected
                          ? 'bg-[#EFE046] text-[#141F1A]'
                          : 'bg-white/10 text-white hover:bg-white/18'
                      }`}
                    >
                      <span>Lets start</span>
                      <span
                        className={`w-5 h-5 rounded-full inline-flex items-center justify-center ${
                          isSelected
                            ? 'bg-[#141F1A] text-white'
                            : 'bg-white text-[#141F1A]'
                        }`}
                      >
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </span>
                    </button>
                  </div>
                </div>

                <div className="w-[112px] sm:w-[126px] h-[160px] shrink-0 rounded-xl overflow-hidden bg-[#1D2D24]">
                  <ResilientImage
                    src={card.image}
                    alt={card.imageAlt}
                    className="w-full h-full object-cover"
                    style={{ objectPosition: card.objectPosition }}
                    fallbackTitle={card.title}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
