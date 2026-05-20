'use client';
import { motion } from 'framer-motion';
import { PRICING_PLANS } from '@/lib/siteData';
import SectionHeader from '@/components/ui/SectionHeader';
import GlowButton from '@/components/ui/GlowButton';

const CHECK_SVG_BLUE   = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 15 15'%3E%3Cpath d='M3 7.5l3 3 6-6' stroke='%2300D1FF' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`;
const CHECK_SVG_PURPLE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 15 15'%3E%3Cpath d='M3 7.5l3 3 6-6' stroke='%237A5CFF' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`;

export default function Pricing() {
  return (
    <section id="pricing" className="relative section-bg-dark">
      <div className="max-w-[1180px] mx-auto px-16 py-36">

        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <SectionHeader
            chip="Pricing"
            title="Transparent pricing. No surprises."
            highlight="No surprises."
            subtitle="Choose the plan that fits your scale. Upgrade or downgrade anytime."
            centered
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-center">
          {PRICING_PLANS.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 80, scale: 0.92, filter: 'blur(12px)' }}
              whileInView={{ opacity: 1, y: 0, scale: plan.popular ? 1.05 : 1, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: i * 0.12 }}
              whileHover={{ y: -8 }}
              className="relative"
            >
              {plan.popular ? (
                /* Popular card — animated rotating border */
                <div
                  className="rounded-2xl animated-border p-9 relative"
                  style={{ background: 'rgba(11,15,23,0.9)' }}
                >
                  <span
                    className="absolute top-4 right-4 px-3 py-1 rounded-full text-[9px] font-bold tracking-[0.8px] uppercase text-white"
                    style={{ background: 'linear-gradient(135deg,#7A5CFF,#00D1FF)' }}
                  >
                    Most Popular
                  </span>
                  <PlanContent plan={plan} popular />
                </div>
              ) : (
                <div className="glass rounded-2xl p-9 border border-white/[0.06] transition-all duration-400 hover:border-neon/[0.15]">
                  <PlanContent plan={plan} popular={false} />
                </div>
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

function PlanContent({
  plan,
  popular,
}: {
  plan: (typeof PRICING_PLANS)[number];
  popular: boolean;
}) {
  const checkUrl = popular ? CHECK_SVG_PURPLE : CHECK_SVG_BLUE;

  return (
    <>
      <div className="text-[11px] font-semibold tracking-[2px] uppercase text-muted mb-3.5">
        {plan.name}
      </div>

      <div
        className="text-[50px] font-bold tracking-[-2px] leading-none mb-1"
        style={
          popular
            ? { background: 'linear-gradient(135deg,#00D1FF,#7A5CFF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }
            : undefined
        }
      >
        {plan.price}
      </div>
      <div className="text-[12px] text-muted mb-7">{plan.period}</div>

      <div className="h-px bg-white/[0.06] mb-6" />

      <ul className="space-y-3 mb-8">
        {plan.features.map((f) => (
          <li
            key={f}
            className="flex items-center gap-2.5 font-inter text-[13px] text-off-white/80"
          >
            <span
              className="w-[15px] h-[15px] flex-shrink-0 rounded-full"
              style={{
                background:  `${checkUrl}, ${popular ? 'rgba(122,92,255,0.09)' : 'rgba(0,209,255,0.09)'}`,
                backgroundSize: 'cover',
                border: `1px solid ${popular ? 'rgba(122,92,255,0.22)' : 'rgba(0,209,255,0.22)'}`,
              }}
            />
            {f}
          </li>
        ))}
      </ul>

      <GlowButton
        variant={popular ? 'primary' : 'secondary'}
        className="w-full justify-center"
      >
        {plan.cta}
      </GlowButton>
    </>
  );
}
