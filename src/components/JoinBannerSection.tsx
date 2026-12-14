import React, { useState } from 'react';
import { Sun } from 'lucide-react';
import { SITE_IMAGES } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

interface JoinBannerSectionProps {
  onOpenQuote: (context?: string) => void;
}

const COMMITMENT_ITEMS = [
  { id: 'change', label: 'Be part of the change' },
  { id: 'involved', label: 'Get involved' },
  { id: 'connected', label: 'Stay connected' },
  { id: 'impact', label: 'Global impact' },
];

export const JoinBannerSection: React.FC<JoinBannerSectionProps> = ({ onOpenQuote }) => {
  const [activeTab, setActiveTab] = useState<string>('change');

  return (
    <section id="join" className="bg-white py-10 sm:py-16">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
        <div className="rounded-[28px] bg-[#536B5E] p-7 sm:p-11 lg:p-12 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy & Interactive Actions */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <h2
                  className="font-display text-white font-semibold tracking-[-0.025em] leading-[1.15] max-w-[460px]"
                  style={{
                    fontSize: 'clamp(1.85rem, 3.1vw, 2.65rem)',
                    textWrap: 'balance',
                  }}
                >
                  Join us on the journey to a sustainable future.
                </h2>

                <p className="mt-4 text-[13px] sm:text-[14px] leading-[1.6] text-white/82 max-w-[430px]">
                  Join us on the path to a sustainable future! Together, we can protect our planet,
                  reduce waste, and embrace renewable energy. Small actions lead to big results.
                </p>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => onOpenQuote('Join Our Sustainability Mission')}
                    className="inline-flex items-center justify-center rounded-full bg-white hover:bg-[#EFE046] text-[#141F1A] text-[12.5px] font-semibold px-6 py-2.5 transition-colors duration-150 shadow-sm cursor-pointer active:scale-[0.98]"
                  >
                    Let&apos;s Safe The World
                  </button>
                </div>
              </div>

              {/* Bottom 4 Interactive Commitment Tabs */}
              <div className="mt-10 pt-4 flex flex-wrap items-center gap-2.5">
                {COMMITMENT_ITEMS.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(item.id);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11.5px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-white/22 text-white'
                          : 'bg-white/10 text-white/80 hover:bg-white/16 hover:text-white'
                      }`}
                    >
                      <Sun className="w-3 h-3 text-white/85 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Image Frame */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] lg:aspect-[5/4] bg-[#405549] shadow-lg">
                <ResilientImage
                  src={SITE_IMAGES.solarTower}
                  alt="Verdant circular eco-tower integrated with solar panel terraces"
                  className="w-full h-full object-cover"
                  fallbackTitle="Sustainable Future Hub"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
