import React, { useState } from 'react';
import { INNOVATION_SLIDES } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

export const InnovationSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const currentSlide = INNOVATION_SLIDES[activeIndex];
  const nextSlide = INNOVATION_SLIDES[(activeIndex + 1) % INNOVATION_SLIDES.length];
  const prevSlide =
    INNOVATION_SLIDES[(activeIndex - 1 + INNOVATION_SLIDES.length) % INNOVATION_SLIDES.length];

  return (
    <section id="innovation" className="bg-white py-10 sm:py-16">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
        <div className="rounded-[28px] bg-[#F2F6F3] px-6 sm:px-10 lg:px-14 py-10 sm:py-12 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column: Heading, Copy & 4-Step Progress Bar */}
            <div className="lg:col-span-5 flex flex-col justify-between py-2">
              <div>
                <h2
                  className="font-display text-[#141F1A] font-semibold tracking-[-0.025em] leading-[1.15] max-w-[360px]"
                  style={{
                    fontSize: 'clamp(1.85rem, 3vw, 2.65rem)',
                    textWrap: 'balance',
                  }}
                >
                  Leading the Way in Eco-Friendly Innovation
                </h2>
                <p className="mt-5 text-[13.5px] sm:text-[14px] leading-[1.65] text-[#5F6C65] max-w-[320px]">
                  Our commitment to a greener future is reflected in every product we create and
                  service we provide.
                </p>
                <div className="mt-6 text-[12.5px] font-medium text-[#2A5B44] tabular-nums">
                  0{activeIndex + 1} / 0{INNOVATION_SLIDES.length} — {currentSlide.metrics}
                </div>
              </div>

              {/* 4-Segment Progress Switcher */}
              <div className="mt-10 pt-4">
                <div
                  className="flex items-center gap-2 max-w-[300px]"
                  role="tablist"
                  aria-label="Innovation highlights"
                >
                  {INNOVATION_SLIDES.map((slide, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`View ${slide.title}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-[3px] flex-1 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141F1A] ${
                          isActive
                            ? 'bg-[#141F1A]'
                            : 'bg-[#C9DCD1] hover:bg-[#9EC2AE]'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Stacked Interactive Card Deck */}
            <div className="lg:col-span-7 flex flex-col gap-3.5 relative">
              {/* Top Peeking Card */}
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + INNOVATION_SLIDES.length) % INNOVATION_SLIDES.length
                  )
                }
                aria-label={`Previous milestone: ${prevSlide.title}`}
                className="w-full text-left rounded-2xl bg-white/65 hover:bg-white/90 px-6 py-2.5 text-[13px] font-medium text-[#5F6C65] truncate transition-colors cursor-pointer border border-[#E2EAE5]"
              >
                {prevSlide.title}
              </button>

              {/* Main Active Showcase Card */}
              <article className="rounded-3xl bg-white p-6 sm:p-8 shadow-[0_10px_30px_rgba(20,31,26,0.04)] border border-[#E6EDE9] transition-all duration-200">
                <h3 className="font-display text-[#141F1A] text-[20px] sm:text-[22px] font-semibold tracking-tight leading-[1.25] max-w-[340px]">
                  {currentSlide.title}
                </h3>
                <p className="mt-2.5 text-[13px] leading-[1.6] text-[#66736D] max-w-[420px]">
                  {currentSlide.description}
                </p>

                <div className="mt-5 rounded-2xl overflow-hidden aspect-[16/10] bg-[#E8EFEA]">
                  <ResilientImage
                    src={currentSlide.image}
                    alt={currentSlide.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500"
                    fallbackTitle={currentSlide.title}
                  />
                </div>
              </article>

              {/* Bottom Peeking Card */}
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % INNOVATION_SLIDES.length)}
                aria-label={`Next milestone: ${nextSlide.title}`}
                className="w-full text-left rounded-2xl bg-white/75 hover:bg-white px-6 py-3.5 font-display text-[17px] font-semibold text-[#66736D] hover:text-[#141F1A] truncate transition-colors cursor-pointer border border-[#E2EAE5]"
              >
                {nextSlide.title}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
