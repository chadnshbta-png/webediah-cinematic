'use client';
import { useState } from 'react';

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

  return (
    <section id="contact" className="relative section-bg-transparent">
      <div className="max-w-[1280px] mx-auto section-px section-py">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-24 items-start lg:items-center">

          {/* Left info */}
          <motion.div
            initial={{ opacity: 0, x: -50, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <SectionHeader
              chip="Get In Touch"
              title="Let's build something extraordinary."
              highlight="extraordinary."
            />
            <p className="font-inter text-[clamp(13px,1.4vw,15px)] leading-[1.8] text-muted mt-4 mb-8 sm:mb-10">
              Ready to transform your business? Our team of experts is standing by to turn your vision into reality.
            </p>

            <div className="space-y-3 sm:space-y-4">
              {CONTACT_INFO.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 + i * 0.07 }}
                  className="flex items-start gap-4 p-4 sm:p-5 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:border-neon/[0.18] transition-colors duration-300"
                >
                  <div
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-[11px] flex items-center justify-center text-base flex-shrink-0 border"
                    style={{ background: 'rgba(0,209,255,0.07)', borderColor: 'rgba(0,209,255,0.12)' }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-[10px] font-bold tracking-[1.8px] uppercase mb-1" style={{ color: '#00D1FF' }}>
                      {item.label}
                    </div>
                    <div className="text-[13px] sm:text-[14px]">{item.value}</div>
                    {item.sub && <div className="text-[11px] sm:text-[12px] text-muted mt-0.5">{item.sub}</div>}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right form */}
          <motion.div
            initial={{ opacity: 0, x: 50, filter: 'blur(12px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            <div
              className="rounded-2xl p-6 sm:p-8 lg:p-10 border border-white/[0.07]"
              style={{ background: 'rgba(11,15,23,0.65)', backdropFilter: 'blur(20px)' }}
            >
              <h3 className="font-bold tracking-[-0.5px] mb-1.5" style={{ fontSize: 'clamp(20px,2.5vw,26px)' }}>
                Start Your Project
              </h3>
              <p className="font-inter text-[12px] sm:text-[13px] text-muted mb-6 sm:mb-8">
                Tell us about your vision — we&apos;ll handle the rest.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                {[
                  { label: 'Full Name',      type: 'text',  ph: 'Your full name' },
                  { label: 'Email Address',  type: 'email', ph: 'your@email.com' },
                  { label: 'Service Needed', type: 'text',  ph: 'e.g. Web App Development' },
                ].map((field) => (
                  <div key={field.label}>
                    <label className="block text-[10px] sm:text-[11px] font-medium tracking-[0.5px] text-muted mb-1.5">
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      placeholder={field.ph}
                      className="w-full px-4 py-3 rounded-[11px] font-inter text-[13px] text-off-white placeholder-muted/40 outline-none transition-all duration-300 focus:ring-[3px]"
                      style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
                      onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(0,209,255,0.35)'; e.currentTarget.style.background = 'rgba(0,209,255,0.025)'; }}
                      onBlur={(e)  => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
                    />
                  </div>
                ))}

                <div>
                  <label className="block text-[10px] sm:text-[11px] font-medium tracking-[0.5px] text-muted mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your project..."
                    className="w-full px-4 py-3 rounded-[11px] font-inter text-[13px] text-off-white placeholder-muted/40 outline-none resize-none sm:resize-y transition-all duration-300"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
                    onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(0,209,255,0.35)'; e.currentTarget.style.background = 'rgba(0,209,255,0.025)'; }}
                    onBlur={(e)  => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
                  />
                </div>

                <GlowButton variant={sent ? 'secondary' : 'primary'} type="submit" className="w-full justify-center mt-1">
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
