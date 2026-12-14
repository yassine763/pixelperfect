import React, { useState } from 'react';
import { TEAM_MEMBERS, SITE_IMAGES, TeamMember } from '../data/siteContent';

export const TeamSection: React.FC = () => {
  const [activeMember, setActiveMember] = useState<TeamMember | null>(null);

  return (
    <section id="team" className="bg-white py-16 sm:py-24">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
        {/* Centered Headline */}
        <h2
          className="font-display text-[#141F1A] font-semibold tracking-[-0.025em] leading-[1.2] text-center max-w-[700px] mx-auto"
          style={{
            fontSize: 'clamp(1.75rem, 3.1vw, 2.55rem)',
            textWrap: 'balance',
          }}
        >
          Our teams the{' '}
          <span
            className="inline-flex items-center justify-center align-middle mx-0.5 -mt-1"
            aria-hidden="true"
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-7 h-7 sm:w-8 sm:h-8 text-[#596962]"
            >
              <circle cx="16" cy="16" r="5" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
              <path
                d="M16 2V7M16 25V30M2 16H7M25 16H30M6.1 6.1L9.6 9.6M22.4 22.4L25.9 25.9M25.9 6.1L22.4 9.6M9.6 22.4L6.1 25.9"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </span>{' '}
          driving force behind our mission to create a more sustainable world.
        </h2>

        {/* 4-Column Portrait Cards */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TEAM_MEMBERS.map((member) => {
            const isSelected = activeMember?.id === member.id;
            return (
              <button
                key={member.id}
                type="button"
                onClick={() => setActiveMember(isSelected ? null : member)}
                aria-expanded={isSelected}
                className={`group relative rounded-2xl overflow-hidden aspect-[6/7] bg-[#DCE5E0] text-left cursor-pointer transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141F1A] ${
                  isSelected ? 'ring-2 ring-[#141F1A]' : ''
                }`}
              >
                <img
                  src={SITE_IMAGES.engineersLineup}
                  alt={`${member.name} — ${member.role}`}
                  referrerPolicy="no-referrer"
                  className="absolute max-w-none pointer-events-none transition-transform duration-300"
                  style={{
                    height: '175%',
                    width: 'auto',
                    top: '-16%',
                    left: '50%',
                    transform: `translateX(-${member.cropX}%)`,
                  }}
                />

                {/* Subtle Bottom Nameplate Scrim */}
                <div
                  className="absolute inset-x-0 bottom-0 h-24 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(16,24,20,0) 0%, rgba(16,24,20,0.72) 100%)',
                  }}
                />

                <div className="absolute inset-x-3 bottom-3 rounded-xl bg-black/35 backdrop-blur-md border border-white/15 px-3.5 py-2.5 text-center transition-colors group-hover:bg-black/48">
                  <div className="font-display text-white text-[14.5px] font-medium tracking-tight">
                    {member.name}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Selected Engineer Bio Bar */}
        {activeMember && (
          <div className="mt-6 rounded-2xl bg-[#F2F6F3] border border-[#DFEAE3] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="font-display text-[16px] font-semibold text-[#141F1A]">
                {activeMember.name} ·{' '}
                <span className="font-normal text-[#4B5A53]">{activeMember.role}</span>
              </div>
              <p className="text-[13px] text-[#5F6C65] mt-1">{activeMember.specialty}</p>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <span className="text-[12.5px] font-medium text-[#2A5B44] tabular-nums">
                {activeMember.experience}
              </span>
              <button
                type="button"
                onClick={() => setActiveMember(null)}
                className="text-[12px] font-medium text-[#5F6C65] hover:text-[#141F1A] underline underline-offset-4 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
