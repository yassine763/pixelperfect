import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HELP_SPREADS } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

export const HowWeHelpSection: React.FC = () => {
  const [spreadIndex, setSpreadIndex] = useState(0);
  const spread = HELP_SPREADS[spreadIndex];

  const handlePrev = () => {
    setSpreadIndex((prev) => (prev - 1 + HELP_SPREADS.length) % HELP_SPREADS.length);
  };

  const handleNext = () => {
    setSpreadIndex((prev) => (prev + 1) % HELP_SPREADS.length);
  };

  return (
    <section id="how-we-help" className="bg-white py-20 sm:py-24">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
        {/* Top Bar with Section Title & Carousel Controls */}
        <div className="flex items-center justify-between gap-4 mb-10">
          <h2
            className="font-display text-[#141F1A] font-semibold tracking-[-0.025em]"
            style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)' }}
          >
            How we help
          </h2>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous impact story"
              className="w-9 h-9 rounded-full border border-[#E2E8E4] hover:border-[#141F1A] text-[#5F6C65] hover:text-[#141F1A] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next impact story"
              className="w-9 h-9 rounded-full border border-[#E2E8E4] hover:border-[#141F1A] text-[#5F6C65] hover:text-[#141F1A] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 3-Column Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-[#EAF0EC]">
              <ResilientImage
                src={spread.leftImage}
                alt={spread.leftAlt}
                className="w-full h-full object-cover"
                fallbackTitle="Solar Eco Architecture"
              />
            </div>
            <p className="mt-5 text-[12.5px] sm:text-[13px] leading-[1.65] text-[#66736D] max-w-[400px]">
              {spread.leftCopy}
            </p>
          </div>

          {/* Center Quote Column */}
          <div className="lg:col-span-3 lg:pt-20 flex flex-col justify-center">
            <div className="w-6 h-6 rounded-full bg-[#3A6B4C] text-white inline-flex items-center justify-center mb-3.5">
              <span className="font-display text-[14px] leading-none font-bold mt-1">&ldquo;</span>
            </div>
            <h3 className="font-display text-[#141F1A] text-[20px] sm:text-[22px] font-semibold leading-[1.25] tracking-tight">
              {spread.quoteTitle}
            </h3>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-4 lg:pt-6">
            <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-[#EAF0EC]">
              <ResilientImage
                src={spread.rightImage}
                alt={spread.rightAlt}
                className="w-full h-full object-cover"
                fallbackTitle="Mountain Solar Housing"
              />
            </div>
            <p className="mt-5 text-[12.5px] sm:text-[13px] leading-[1.65] text-[#66736D]">
              {spread.rightCopy}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
