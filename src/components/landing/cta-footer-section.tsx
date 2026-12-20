'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { MessageCircle, Phone, Instagram, ArrowRight, Sparkles } from 'lucide-react';
import { WHATSAPP_LINK, WHATSAPP_NUMBER, WHATSAPP_NUMBER_RAW } from './constants';

export function CTASection() {
  return (
    <section id="cta" className="section-padding relative z-10">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden p-8 sm:p-12 md:p-16 text-center"
          style={{
            background: 'linear-gradient(135deg, #0D0D14 0%, #0A0A0F 50%, #0D0D14 100%)',
            border: '1px solid rgba(0, 255, 159, 0.15)',
            boxShadow: '0 0 60px rgba(0, 255, 159, 0.05), 0 0 120px rgba(0, 240, 255, 0.03)',
          }}
        >
          {/* Background decorations */}
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{
              background: 'linear-gradient(90deg, transparent, #00FF9F44, #00F0FF44, #A855F744, transparent)',
            }}
            aria-hidden="true"
          />
          <div
            className="absolute bottom-0 left-0 right-0 h-px"
            style={{
              background: 'linear-gradient(90deg, transparent, #A855F744, #00F0FF44, #00FF9F44, transparent)',
            }}
            aria-hidden="true"
          />

          {/* Corner glows */}
          <div
            className="absolute top-0 left-0 w-32 h-32 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(0,255,159,0.08) 0%, transparent 70%)' }}
            aria-hidden="true"
          />
          <div
            className="absolute bottom-0 right-0 w-40 h-40 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.06) 0%, transparent 70%)' }}
            aria-hidden="true"
          />

          <div className="relative z-10">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-6"
            >
              <Sparkles className="w-10 h-10 text-neon-green mx-auto mb-4 animate-neon-pulse" />
            </motion.div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Ready to{' '}
              <span className="gradient-text">Go Viral</span>?
            </h2>

            <p className="text-cyber-muted text-base sm:text-lg max-w-xl mx-auto mb-8 leading-relaxed">
              Join 10,000+ happy customers who trust SecretGrowth for real Instagram growth.
              Start today and see results in minutes.
            </p>

            {/* WhatsApp CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="neon-btn text-lg sm:text-xl px-8 sm:px-12 py-4 sm:py-5 rounded-xl font-bold inline-flex items-center gap-3 group"
              >
                <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
                Order on WhatsApp
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={`tel:+${WHATSAPP_NUMBER_RAW}`}
                className="neon-btn-outline inline-flex items-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
            </div>

            {/* Contact info */}
            <div className="flex flex-col items-center gap-3">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-lg sm:text-xl font-bold neon-text-green hover:opacity-80 transition-opacity no-underline"
              >
                <Phone className="w-5 h-5" />
                {WHATSAPP_NUMBER}
              </a>
              <div className="flex items-center gap-4 text-xs text-cyber-muted font-mono">
                <span className="flex items-center gap-1">
                  <Instagram className="w-3.5 h-3.5" /> @secretgrowth.ig
                </span>
                <span>•</span>
                <span>24/7 Support</span>
                <span>•</span>
                <span>Instant Response</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-cyber-border/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
              <Image
                src="/logo.png"
                alt=""
                width={24}
                height={24}
                className="w-5 h-5 object-contain"
              />
              <span className="text-lg font-bold gradient-text">SecretGrowth</span>
            </div>
            <p className="text-xs text-cyber-muted font-mono">
              India&apos;s Most Trusted Instagram Growth Service
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-sm">
            <a href="#pricing" className="text-cyber-muted hover:text-neon-green transition-colors no-underline">
              Pricing
            </a>
            <a href="#why" className="text-cyber-muted hover:text-neon-green transition-colors no-underline">
              Services
            </a>
            <a href="#faq" className="text-cyber-muted hover:text-neon-green transition-colors no-underline">
              FAQ
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyber-muted hover:text-neon-green transition-colors no-underline"
            >
              Contact
            </a>
          </div>

          {/* WhatsApp number + credit */}
          <div className="text-center md:text-right">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-mono neon-text-green no-underline hover:opacity-80 transition-opacity"
            >
              📱 {WHATSAPP_NUMBER}
            </a>
            <p className="text-[10px] text-cyber-muted/50 mt-1">
              © {currentYear} SecretGrowth. All rights reserved.
            </p>
          </div>
        </div>

        {/* SubzAgency credit */}
        <div className="mt-6 pt-4 border-t border-cyber-border/20 text-center">
          <p className="text-[11px] text-cyber-muted/40">
            Made with 💚 by{' '}
            <a
              href="https://subzagency.online"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neon-cyan/50 hover:text-neon-cyan/80 transition-colors no-underline"
            >
              SubzAgency
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
