'use client';
import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CONTACT_INFO } from '@/lib/siteData';
import SectionHeader from '@/components/ui/SectionHeader';
import GlowButton from '@/components/ui/GlowButton';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };

  const fadeL = (delay = 0) => ({
    initial:    { opacity: 0, x: -60, filter: 'blur(8px)' },
    whileInView:{ opacity: 1, x: 0,   filter: 'blur(0px)' },
    viewport:   { once: true, margin: '-80px' },
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay },
  });

  const fadeR = (delay = 0) => ({
    initial:    { opacity: 0, x: 60, filter: 'blur(12px)' },
    whileInView:{ opacity: 1, x: 0,  filter: 'blur(0px)' },
    viewport:   { once: true, margin: '-80px' },
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1], delay },
  });

  return (
    <section id="contact" className="relative section-bg-transparent">
      <div className="max-w-[1280px] mx-auto px-16 py-36">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">

          {/* ── Left: Info ── */}
          <motion.div {...fadeL(0)}>
            <SectionHeader
              chip="Get In Touch"
              title="Let's build something extraordinary."
              highlight="extraordinary."
            />
            <p className="font-inter text-[15px] leading-[1.8] text-muted mt-4 mb-10 max-w-md">
              Ready to transform your business? Our team of experts is standing by to turn your
              vision into reality.
            </p>

            <div className="space-y-4">
              {CONTACT_INFO.map((item, i) => (
                <motion.div
                  key={item.label}
                  {...fadeL(0.1 + i * 0.07)}
                  className="flex items-start gap-5 p-5 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:border-neon/[0.18] transition-colors duration-300"
                >
                  <div
                    className="w-10 h-10 rounded-[11px] flex items-center justify-center text-base flex-shrink-0 border"
                    style={{ background: 'rgba(0,209,255,0.07)', borderColor: 'rgba(0,209,255,0.12)' }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div
                      className="text-[10px] font-bold tracking-[1.8px] uppercase mb-1.5"
                      style={{ color: '#00D1FF' }}
                    >
                      {item.label}
                    </div>
                    <div className="text-[14px]">{item.value}</div>
                    {item.sub && (
                      <div className="text-[12px] text-muted mt-0.5">{item.sub}</div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ── Right: Form ── */}
          <motion.div {...fadeR(0.15)}>
            <div
              className="rounded-2xl p-10 border border-white/[0.07]"
              style={{ background: 'rgba(11,15,23,0.65)', backdropFilter: 'blur(20px)' }}
            >
              <h3 className="text-[26px] font-bold tracking-[-0.5px] mb-2">Start Your Project</h3>
              <p className="font-inter text-[13px] text-muted mb-8">
                Tell us about your vision — we&apos;ll handle the rest.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                {[
                  { label: 'Full Name',      type: 'text',  ph: 'Your full name' },
                  { label: 'Email Address',  type: 'email', ph: 'your@email.com' },
                  { label: 'Service Needed', type: 'text',  ph: 'e.g. Web App Development' },
                ].map((field) => (
                  <div key={field.label}>
                    <label className="block text-[11px] font-medium tracking-[0.5px] text-muted mb-2">
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      placeholder={field.ph}
                      className="w-full px-4 py-3 rounded-[11px] font-inter text-[13px] text-off-white placeholder-muted/40 outline-none transition-all duration-300 focus:ring-[3px]"
                      style={{
                        background:   'rgba(255,255,255,0.03)',
                        border:       '1px solid rgba(255,255,255,0.07)',
                        '--tw-ring-color': 'rgba(0,209,255,0.06)',
                      } as React.CSSProperties}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(0,209,255,0.35)';
                        e.currentTarget.style.background  = 'rgba(0,209,255,0.025)';
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                        e.currentTarget.style.background  = 'rgba(255,255,255,0.03)';
                      }}
                    />
                  </div>
                ))}

                <div>
                  <label className="block text-[11px] font-medium tracking-[0.5px] text-muted mb-2">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your project..."
                    className="w-full px-4 py-3 rounded-[11px] font-inter text-[13px] text-off-white placeholder-muted/40 outline-none resize-y transition-all duration-300"
                    style={{
                      background: 'rgba(255,255,255,0.03)',
                      border:     '1px solid rgba(255,255,255,0.07)',
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(0,209,255,0.35)';
                      e.currentTarget.style.background  = 'rgba(0,209,255,0.025)';
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                      e.currentTarget.style.background  = 'rgba(255,255,255,0.03)';
                    }}
                  />
                </div>

                <GlowButton
                  variant={sent ? 'secondary' : 'primary'}
                  type="submit"
                  className="w-full justify-center mt-1"
                >
                  {sent ? 'Message Sent ✓' : 'Send Message →'}
                </GlowButton>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
