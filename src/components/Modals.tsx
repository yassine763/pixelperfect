import React, { useEffect, useState } from 'react';
import { CheckCircle2, Play, Wind, X } from 'lucide-react';
import { SITE_IMAGES } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

interface QuoteModalProps {
  isOpen: boolean;
  initialTopic: string;
  onClose: () => void;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, initialTopic, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [solution, setSolution] = useState(initialTopic || 'Solar Panels');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSolution(initialTopic || 'Solar Panels');
    setSubmitted(false);
    setError('');
  }, [initialTopic, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid work or personal email.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[460px] rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#E4ECE7]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close consultation modal"
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#F2F6F3] hover:bg-[#E2ECE6] text-[#141F1A] inline-flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="w-12 h-12 rounded-full bg-[#E6F4EC] text-[#2A5B44] inline-flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 id="quote-modal-title" className="font-display text-[22px] font-semibold text-[#141F1A]">
              Request received
            </h3>
            <p className="mt-2 text-[13.5px] leading-[1.6] text-[#5F6C65]">
              Thank you, {name}. Our engineering team will review your {solution} inquiry and send a
              tailored sustainability plan to {email}.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-full bg-[#141F1A] text-white text-[13px] font-semibold px-6 py-2.5 cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <h3 id="quote-modal-title" className="font-display text-[22px] font-semibold text-[#141F1A] pr-8">
              Start your clean energy plan
            </h3>
            <p className="mt-1.5 text-[13px] text-[#5F6C65]">
              Speak with a GeeVolt engineer about solar arrays, wind systems, or circular recycling.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label htmlFor="quote-name" className="block text-[12px] font-medium text-[#141F1A] mb-1">
                  Full Name
                </label>
                <input
                  id="quote-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Morgan"
                  className="w-full rounded-xl border border-[#DCE5DF] px-3.5 py-2.5 text-[13.5px] text-[#141F1A] focus:outline-none focus:border-[#141F1A]"
                />
              </div>

              <div>
                <label htmlFor="quote-email" className="block text-[12px] font-medium text-[#141F1A] mb-1">
                  Email Address
                </label>
                <input
                  id="quote-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full rounded-xl border border-[#DCE5DF] px-3.5 py-2.5 text-[13.5px] text-[#141F1A] focus:outline-none focus:border-[#141F1A]"
                />
              </div>

              <div>
                <label htmlFor="quote-topic" className="block text-[12px] font-medium text-[#141F1A] mb-1">
                  Focus Area
                </label>
                <select
                  id="quote-topic"
                  value={solution}
                  onChange={(e) => setSolution(e.target.value)}
                  className="w-full rounded-xl border border-[#DCE5DF] bg-white px-3.5 py-2.5 text-[13.5px] text-[#141F1A] focus:outline-none focus:border-[#141F1A]"
                >
                  <option value={initialTopic}>{initialTopic}</option>
                  <option value="Solar Panels">Efficient Solar Panels</option>
                  <option value="Sustainable Designs">Sustainable Designs</option>
                  <option value="Advanced Recycling Systems">Advanced Recycling Systems</option>
                  <option value="Renewable Energy Solutions">Renewable Energy Solutions</option>
                </select>
              </div>

              <div>
                <label htmlFor="quote-notes" className="block text-[12px] font-medium text-[#141F1A] mb-1">
                  Project Details (Optional)
                </label>
                <textarea
                  id="quote-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Site location, estimated energy demand, or timeline..."
                  className="w-full rounded-xl border border-[#DCE5DF] px-3.5 py-2 text-[13.5px] text-[#141F1A] focus:outline-none focus:border-[#141F1A] resize-none"
                />
              </div>

              {error && (
                <p className="text-[12px] text-red-600" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-full bg-[#EFE046] hover:bg-[#f6e85c] text-[#141F1A] text-[13.5px] font-semibold py-3 transition-colors cursor-pointer"
              >
                Request Consultation
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

interface VideoFilmModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VideoFilmModal: React.FC<VideoFilmModalProps> = ({ isOpen, onClose }) => {
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!isOpen) return;
    setPlaying(true);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="film-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[680px] rounded-3xl bg-[#141F1A] text-white overflow-hidden border border-white/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-video bg-[#0F1813]">
          <ResilientImage
            src={SITE_IMAGES.ecoFarm}
            alt="GeeVolt wind and solar eco-farm film preview"
            className={`w-full h-full object-cover transition-transform duration-[6000ms] ${
              playing ? 'scale-105' : 'scale-100'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141F1A] via-black/25 to-black/30" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close film preview"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/45 hover:bg-black/70 text-white inline-flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>

          <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#EFE046]">
                <Wind className="w-3.5 h-3.5" aria-hidden="true" />
                <span>2026 Field Documentary · 02:18</span>
              </div>
              <h3 id="film-modal-title" className="font-display text-[20px] font-semibold mt-1">
                Inside GeeVolt Circular Energy Parks
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="rounded-full bg-[#EFE046] text-[#141F1A] px-4 py-2 text-[12px] font-semibold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              <span>{playing ? 'Pause Reel' : 'Play Reel'}</span>
            </button>
          </div>
        </div>

        <div className="p-6 text-[13px] text-white/80 leading-[1.6]">
          See how GeeVolt integrates low-impact wind turbines, bifacial solar arrays, and regional
          panel recovery facilities to power over 10 million households and rural cooperatives.
        </div>
      </div>
    </div>
  );
};
