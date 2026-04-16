'use client';

import { MatrixRain, CyberGrid, FloatingOrbs } from '@/components/landing/matrix-rain';
import { Header } from '@/components/landing/header';
import { HeroSection } from '@/components/landing/hero-section';
import { PricingSection } from '@/components/landing/pricing-section';
import { WhySection, HowItWorksSection } from '@/components/landing/features-section';
import { TestimonialsSection, FAQSection } from '@/components/landing/testimonials-faq-section';
import { CTASection, Footer } from '@/components/landing/cta-footer-section';

export default function Home() {
  return (
    <div className="min-h-screen bg-cyber-darker text-foreground overflow-x-hidden">
      {/* Background effects */}
      <CyberGrid />
      <MatrixRain />
      <FloatingOrbs />

      {/* Navigation */}
      <Header />

      {/* Main content */}
      <main className="relative z-10">
        <HeroSection />
        <PricingSection />
        <WhySection />
        <HowItWorksSection />
        <TestimonialsSection />
        <FAQSection />
        <CTASection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
