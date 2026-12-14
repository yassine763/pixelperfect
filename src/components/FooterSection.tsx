import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { FOOTER_COLUMNS } from '../data/siteContent';

export const FooterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!isValid) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setEmail('');
  };

  return (
    <footer id="footer" className="bg-white pt-16 pb-10 border-t border-[#EFF3F0]">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14">
          {/* Left Newsletter & Socials */}
          <div className="lg:col-span-5 max-w-[340px]">
            <h3 className="font-display text-[#141F1A] text-[15px] font-semibold tracking-tight">
              Subscribe to our newsletter.
            </h3>
            <p className="mt-2 text-[12px] leading-[1.6] text-[#66736D]">
              Want to stay up to date with news and updates about our services? Subscribe.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-5">
              <div className="flex items-center rounded-full bg-[#F5F7F6] border border-[#E6ECE8] focus-within:border-[#141F1A] pl-4 pr-1.5 py-1.5 transition-colors">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Email"
                  className="w-full bg-transparent text-[13px] text-[#141F1A] placeholder:text-[#8E9B94] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="w-8 h-8 rounded-full bg-white hover:bg-[#EFE046] text-[#141F1A] inline-flex items-center justify-center shrink-0 transition-colors shadow-xs cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              {status === 'error' && (
                <p className="mt-2 text-[11.5px] text-red-600" role="alert">
                  Please enter a valid email address.
                </p>
              )}
              {status === 'success' && (
                <p
                  className="mt-2 inline-flex items-center gap-1.5 text-[11.5px] text-[#2A5B44] font-medium"
                  role="status"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Subscribed! Clean energy updates will arrive in your inbox.
                </p>
              )}
            </form>

            {/* 4 Social Buttons */}
            <div className="mt-6 flex items-center gap-2.5">
              {[
                {
                  name: 'YouTube',
                  href: '#footer',
                  icon: (
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.9 12l-6.3 3.6Z" />
                    </svg>
                  ),
                },
                {
                  name: 'Facebook',
                  href: '#footer',
                  icon: (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
                    </svg>
                  ),
                },
                {
                  name: 'Twitter',
                  href: '#footer',
                  icon: (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23Z" />
                    </svg>
                  ),
                },
                {
                  name: 'LinkedIn',
                  href: '#footer',
                  icon: (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002ZM7 8.48H3V21h4V8.48Zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68Z" />
                    </svg>
                  ),
                },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="w-7 h-7 rounded-full bg-[#141F1A] hover:bg-[#3A6B4C] text-white inline-flex items-center justify-center transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right 4 Navigation Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h4 className="font-display text-[#141F1A] text-[13.5px] font-semibold">
                  {col.heading}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-[12.5px] text-[#66736D] hover:text-[#141F1A] transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-[#EFF3F0] text-center">
          <p className="text-[11px] text-[#8E9B94]">
            &copy;2026 GeeVolt Solar &amp; Wind Energy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
