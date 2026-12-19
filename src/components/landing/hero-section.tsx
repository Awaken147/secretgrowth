'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { MessageCircle, Sparkles, Zap } from 'lucide-react';

const WHATSAPP_LINK = 'https://wa.me/9162970977642';

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Scan line effect */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        aria-hidden="true"
      >
        <div
          className="w-full h-px opacity-20"
          style={{
            background: 'linear-gradient(90deg, transparent, #00FF9F, transparent)',
            animation: 'scan-line 8s linear infinite',
          }}
        />
      </div>

      <div className="relative z-20 max-w-5xl mx-auto text-center px-4 sm:px-6 py-20">
        {/* Brand mark */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-6 flex items-center justify-center gap-3"
        >
          <div className="relative">
            <Image
              src="/logo.png"
              alt=""
              width={48}
              height={48}
              className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
            />
            <div className="absolute inset-0 blur-lg bg-neon-cyan/20 rounded-full" />
          </div>
          <span className="text-cyber-muted text-sm sm:text-base font-mono tracking-widest uppercase">
            India&apos;s #1 Growth Service
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tight mb-4"
        >
          <span className="gradient-text glitch-hover inline-block">Secret</span>
          <br />
          <span
            className="neon-text-green inline-block"
            style={{
              textShadow: '0 0 20px #00FF9F66, 0 0 40px #00FF9F44, 0 0 80px #00FF9F22, 0 0 120px #00FF9F11',
            }}
          >
            Growth
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="mb-4"
        >
          <p className="text-lg sm:text-xl md:text-2xl font-semibold neon-text-cyan tracking-wide">
            Instagram All Services
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 mt-2 text-sm sm:text-base text-cyber-muted font-mono">
            <span className="flex items-center gap-1">
              <Zap className="w-4 h-4 text-neon-green" /> Real
            </span>
            <span className="text-neon-green">•</span>
            <span className="flex items-center gap-1">
              <Sparkles className="w-4 h-4 text-neon-cyan" /> Non-Drop
            </span>
            <span className="text-neon-green">•</span>
            <span className="flex items-center gap-1">
              <Zap className="w-4 h-4 text-neon-purple" /> Genuine Growth
            </span>
          </div>
        </motion.div>

        {/* Trust line */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-cyber-muted text-sm sm:text-base font-medium mb-8 tracking-wide"
        >
          Most Trustworthy &bull; Genuine &bull; Cheapest Rates in India
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }}
          className="mb-6"
        >
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="neon-btn text-lg sm:text-xl px-8 sm:px-12 py-4 sm:py-5 rounded-xl font-bold inline-flex items-center gap-3 group"
          >
            <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
            Order Now on WhatsApp
            <span className="animate-neon-pulse">→</span>
          </a>
        </motion.div>

        {/* Bottom trust text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs sm:text-sm text-cyber-muted/70 font-mono"
        >
          <span>⚡ Delivered in minutes</span>
          <span className="hidden sm:inline text-neon-green/30">|</span>
          <span>🇮🇳 Real Indian Audience</span>
          <span className="hidden sm:inline text-neon-green/30">|</span>
          <span>🔒 Non-Drop Guaranteed</span>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 z-10 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, #050508 0%, transparent 100%)',
        }}
        aria-hidden="true"
      />
    </section>
  );
}
