'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  Heart,
  Eye,
  EyeOff,
  Share2,
  MessageSquare,
  Crown,
  Check,
  ArrowRight,
} from 'lucide-react';
import { WHATSAPP_LINK } from './constants';

type ServiceCategory = 'followers' | 'likes' | 'views' | 'story-views' | 'share-reach' | 'comments';

interface PricingTier {
  count: string;
  price: string;
  popular?: boolean;
}

interface ServiceTab {
  id: ServiceCategory;
  label: string;
  icon: React.ElementType;
  color: string;
  tiers: PricingTier[];
  note?: string;
}

const services: ServiceTab[] = [
  {
    id: 'followers',
    label: 'Followers',
    icon: Users,
    color: '#00FF9F',
    tiers: [
      { count: '100', price: '₹45' },
      { count: '500', price: '₹180' },
      { count: '1,000', price: '₹320' },
      { count: '2,000', price: '₹599', popular: true },
      { count: '5,000', price: '₹1,399' },
      { count: '10,000', price: '₹2,499' },
      { count: '20,000', price: '₹4,499' },
    ],
    note: 'Real Indian Followers • Non-Drop • Instant Start',
  },
  {
    id: 'likes',
    label: 'Likes',
    icon: Heart,
    color: '#FF00E5',
    tiers: [
      { count: '100', price: '₹25' },
      { count: '500', price: '₹99' },
      { count: '1,000', price: '₹169' },
      { count: '2,000', price: '₹299', popular: true },
      { count: '5,000', price: '₹649' },
      { count: '10,000', price: '₹1,149' },
    ],
    note: 'Real Indian Likes • High Quality • Fast Delivery',
  },
  {
    id: 'views',
    label: 'Views',
    icon: Eye,
    color: '#00F0FF',
    tiers: [
      { count: '100', price: '₹15' },
      { count: '500', price: '₹55' },
      { count: '1,000', price: '₹89' },
      { count: '5,000', price: '₹349', popular: true },
      { count: '10,000', price: '₹599' },
    ],
    note: 'Real Views • High Retention • Instant Delivery',
  },
  {
    id: 'story-views',
    label: 'Story Views',
    icon: EyeOff,
    color: '#A855F7',
    tiers: [
      { count: '100', price: '₹20' },
      { count: '500', price: '₹79' },
      { count: '1,000', price: '₹139' },
      { count: '5,000', price: '₹549', popular: true },
      { count: '10,000', price: '₹999' },
    ],
    note: 'Real Story Views • Indian Audience • Non-Drop',
  },
  {
    id: 'share-reach',
    label: 'Share / Reach',
    icon: Share2,
    color: '#F472B6',
    tiers: [
      { count: '100', price: '₹30' },
      { count: '500', price: '₹119' },
      { count: '1,000', price: '₹199' },
      { count: '5,000', price: '₹799', popular: true },
      { count: '10,000', price: '₹1,399' },
    ],
    note: 'Genuine Shares & Reach • Organic Looking • Fast',
  },
  {
    id: 'comments',
    label: 'Comments',
    icon: MessageSquare,
    color: '#FFD700',
    tiers: [
      { count: '10', price: '₹50' },
      { count: '50', price: '₹199' },
      { count: '100', price: '₹349', popular: true },
      { count: '500', price: '₹1,499' },
    ],
    note: 'Custom Comments Available • Real Accounts • Indian',
  },
];

export function PricingSection() {
  const [activeTab, setActiveTab] = useState<ServiceCategory>('followers');
  const activeService = services.find((s) => s.id === activeTab)!;

  return (
    <section id="pricing" className="section-padding relative z-10">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-xs font-mono text-neon-green mb-4">
            <Crown className="w-3.5 h-3.5" />
            BEST PRICES IN INDIA
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3">
            <span className="gradient-text">Pricing</span>{' '}
            <span className="text-foreground">Plans</span>
          </h2>
          <p className="text-cyber-muted text-sm sm:text-base max-w-lg mx-auto">
            Choose your package. Bulk orders available. Unlimited followers &amp; likes possible.
          </p>
        </motion.div>

        {/* Service tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10"
        >
          {services.map((service) => {
            const Icon = service.icon;
            const isActive = activeTab === service.id;
            return (
              <button
                key={service.id}
                onClick={() => setActiveTab(service.id)}
                className={`flex items-center gap-2 px-3 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'glass-card shadow-lg'
                    : 'bg-transparent border border-cyber-border/50 text-cyber-muted hover:border-cyber-border hover:text-foreground'
                }`}
                style={
                  isActive
                    ? {
                        borderColor: service.color + '44',
                        boxShadow: `0 0 20px ${service.color}15`,
                        color: service.color,
                      }
                    : {}
                }
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{service.label}</span>
                <span className="sm:hidden">{service.label.split(' ')[0]}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Pricing cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
          >
            {activeService.tiers.map((tier, idx) => (
              <motion.div
                key={tier.count}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.3 }}
                className={`relative rounded-2xl p-5 sm:p-6 transition-all duration-300 group ${
                  tier.popular
                    ? 'glass-card animate-border-glow'
                    : 'bg-cyber-card/50 border border-cyber-border/30 hover:border-cyber-border/60'
                }`}
              >
                {tier.popular && (
                  <div
                    className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider"
                    style={{
                      background: `linear-gradient(135deg, ${activeService.color}, ${activeService.color}88)`,
                      color: '#050508',
                    }}
                  >
                    Popular
                  </div>
                )}
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-cyber-muted text-xs font-mono mb-1">
                      {activeService.label}
                    </p>
                    <p className="text-2xl sm:text-3xl font-bold text-foreground">
                      {tier.count}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-cyber-muted">Starting at</p>
                    <p
                      className="text-2xl sm:text-3xl font-bold"
                      style={{ color: activeService.color }}
                    >
                      {tier.price}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-cyber-muted mb-4">
                  <Check className="w-3.5 h-3.5 text-neon-green" />
                  <span>Instant Delivery • Non-Drop</span>
                </div>
                <a
                  href={`${WHATSAPP_LINK}?text=Hi!%20I%20want%20to%20order%20${tier.count}%20${activeService.label}%20(${tier.price})`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer no-underline"
                  style={{
                    background: tier.popular
                      ? `linear-gradient(135deg, ${activeService.color}22, ${activeService.color}11)`
                      : 'rgba(255,255,255,0.03)',
                    border: `1px solid ${activeService.color}${tier.popular ? '44' : '22'}`,
                    color: activeService.color,
                  }}
                >
                  Order Now
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Service note */}
        <motion.p
          key={`note-${activeTab}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-cyber-muted/70 text-xs font-mono mt-6"
        >
          {activeService.note}
        </motion.p>

        {/* Bulk order banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 glass-card rounded-2xl p-6 sm:p-8 text-center"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">
            <div className="flex items-center gap-2 text-sm sm:text-base">
              <span className="text-neon-green font-bold">📦 Bulk Orders Available</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-cyber-border" />
            <div className="flex items-center gap-2 text-sm sm:text-base">
              <span className="text-neon-cyan font-bold">♾️ Unlimited Followers/Likes</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-cyber-border" />
            <div className="flex items-center gap-2 text-sm sm:text-base">
              <span className="text-neon-purple font-bold">📺 Facebook &amp; YouTube Also Available</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
