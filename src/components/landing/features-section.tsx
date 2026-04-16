'use client';

import { motion } from 'framer-motion';
import { Shield, Users, Zap, IndianRupee, BadgeCheck } from 'lucide-react';
import { WHATSAPP_LINK } from './constants';

const features = [
  {
    icon: Shield,
    title: 'Non-Drop Guarantee',
    description: 'Our followers stay. We provide replacement guarantee for any drops within 30 days.',
    color: '#00FF9F',
  },
  {
    icon: Users,
    title: 'Real Indian Audience',
    description: '100% real Indian profiles. No bots, no fakes. Genuine engagement from real people.',
    color: '#00F0FF',
  },
  {
    icon: Zap,
    title: 'Instant Delivery',
    description: 'Orders start within minutes. Full delivery within hours. Fast, reliable service.',
    color: '#A855F7',
  },
  {
    icon: IndianRupee,
    title: 'Cheapest Rates',
    description: 'Best prices in India. Starting at just ₹15. Bulk discounts available for large orders.',
    color: '#FF00E5',
  },
  {
    icon: BadgeCheck,
    title: '100% Genuine',
    description: 'Verified service with thousands of happy customers. Trusted by influencers and brands.',
    color: '#F472B6',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function WhySection() {
  return (
    <section id="why" className="section-padding relative z-10">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-xs font-mono text-neon-cyan mb-4">
            <Shield className="w-3.5 h-3.5" />
            TRUSTED BY THOUSANDS
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3">
            Why{' '}
            <span className="gradient-text">SecretGrowth</span>
          </h2>
          <p className="text-cyber-muted text-sm sm:text-base max-w-lg mx-auto">
            India&apos;s most trusted Instagram growth service with real results.
          </p>
        </motion.div>

        {/* Feature cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className="glass-card rounded-2xl p-6 sm:p-7 group transition-all duration-300 hover:scale-[1.02]"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: feature.color + '11',
                    border: `1px solid ${feature.color}22`,
                  }}
                >
                  <Icon className="w-6 h-6" style={{ color: feature.color }} />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-cyber-muted leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 glass-card rounded-2xl p-6 sm:p-8"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '10,000+', label: 'Happy Clients' },
              { value: '50M+', label: 'Followers Delivered' },
              { value: '99.9%', label: 'Satisfaction Rate' },
              { value: '24/7', label: 'Support Available' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl sm:text-3xl font-bold neon-text-green">{stat.value}</p>
                <p className="text-xs sm:text-sm text-cyber-muted mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const steps = [
  {
    step: '01',
    title: 'Choose Your Package',
    description: 'Browse our pricing and select the service you need — followers, likes, views, or more.',
    icon: '📋',
    color: '#00FF9F',
  },
  {
    step: '02',
    title: 'Send Your Username',
    description: 'Message us on WhatsApp with your Instagram username and the package you want.',
    icon: '💬',
    color: '#00F0FF',
  },
  {
    step: '03',
    title: 'Make Payment',
    description: 'Pay via UPI, Google Pay, PhonePe, or any preferred method. We accept all modes.',
    icon: '💳',
    color: '#A855F7',
  },
  {
    step: '04',
    title: 'Watch Your Growth',
    description: 'Sit back and watch your Instagram grow! Delivery starts within minutes of payment.',
    icon: '🚀',
    color: '#FF00E5',
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="section-padding relative z-10">
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-xs font-mono text-neon-purple mb-4">
            <Zap className="w-3.5 h-3.5" />
            SIMPLE PROCESS
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3">
            How It{' '}
            <span className="gradient-text">Works</span>
          </h2>
          <p className="text-cyber-muted text-sm sm:text-base max-w-lg mx-auto">
            Get started in 4 simple steps. No passwords needed. 100% safe.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-6 sm:left-8 top-0 bottom-0 w-px"
            style={{
              background: `linear-gradient(to bottom, #00FF9F33, #00F0FF33, #A855F733, #FF00E533)`,
            }}
            aria-hidden="true"
          />

          <div className="space-y-8 sm:space-y-10">
            {steps.map((step, idx) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative flex gap-5 sm:gap-7"
              >
                {/* Step number dot */}
                <div
                  className="relative z-10 flex-shrink-0 w-12 sm:w-16 h-12 sm:h-16 rounded-2xl flex items-center justify-center glass-card"
                  style={{
                    borderColor: step.color + '33',
                    boxShadow: `0 0 20px ${step.color}11`,
                  }}
                >
                  <span className="text-xl sm:text-2xl">{step.icon}</span>
                  {/* Pulse ring */}
                  <div
                    className="absolute inset-0 rounded-2xl animate-neon-pulse"
                    style={{ boxShadow: `0 0 15px ${step.color}22` }}
                    aria-hidden="true"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 pt-1 sm:pt-2">
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className="text-xs font-mono font-bold px-2 py-0.5 rounded"
                      style={{ color: step.color, background: step.color + '11' }}
                    >
                      STEP {step.step}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-foreground mb-1">
                    {step.title}
                  </h3>
                  <p className="text-sm text-cyber-muted leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-10"
        >
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="neon-btn-outline"
          >
            Start Now — It&apos;s That Easy
          </a>
        </motion.div>
      </div>
    </section>
  );
}
