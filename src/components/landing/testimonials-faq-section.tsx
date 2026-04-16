'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronDown } from 'lucide-react';

const testimonials = [
  {
    name: 'Priya Sharma',
    location: 'Mumbai, Maharashtra',
    avatar: 'PS',
    rating: 5,
    text: 'Best service I\'ve ever used! Got 5000 followers within 2 hours. All real accounts and none dropped. SecretGrowth is legit!',
    service: 'Instagram Followers',
    color: '#00FF9F',
  },
  {
    name: 'Rahul Verma',
    location: 'Delhi, NCR',
    avatar: 'RV',
    rating: 5,
    text: 'I\'m a small business owner and this service helped me gain credibility on Instagram. Real Indian followers at amazing prices. Highly recommend!',
    service: 'Followers + Likes Combo',
    color: '#00F0FF',
  },
  {
    name: 'Ananya Patel',
    location: 'Ahmedabad, Gujarat',
    avatar: 'AP',
    rating: 5,
    text: 'Fast delivery, great customer support on WhatsApp. They responded within minutes and my order was completed super fast. Will order again!',
    service: 'Story Views + Likes',
    color: '#A855F7',
  },
  {
    name: 'Vikram Singh',
    location: 'Jaipur, Rajasthan',
    avatar: 'VS',
    rating: 5,
    text: 'I\'ve tried many services before but SecretGrowth is the only one that actually delivers real followers. Non-drop guarantee is real. Amazing quality.',
    service: 'Instagram Followers',
    color: '#FF00E5',
  },
];

const faqs = [
  {
    question: 'Are the followers real?',
    answer: 'Yes, 100% real Indian profiles. We never use bots or fake accounts. All followers are genuine people with active Instagram accounts.',
  },
  {
    question: 'Will the followers drop?',
    answer: 'We provide a non-drop guarantee. In the rare case of any drops within 30 days, we provide free replacements instantly. Our retention rate is over 95%.',
  },
  {
    question: 'How fast is the delivery?',
    answer: 'Orders start within minutes of payment confirmation. Most orders are completed within 1-6 hours depending on the quantity. Large orders may take up to 24 hours.',
  },
  {
    question: 'Do you need my password?',
    answer: 'Absolutely not! We only need your Instagram username/URL. We never ask for passwords or any sensitive information. Your account safety is our priority.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept UPI, Google Pay, PhonePe, Paytm, Bank Transfer, and all major payment methods. Payment details are shared on WhatsApp after you place your order.',
  },
  {
    question: 'Do you also provide Facebook and YouTube services?',
    answer: 'Yes! We provide all social media growth services including Facebook likes, followers, YouTube views, subscribers, and more. Contact us on WhatsApp for details.',
  },
  {
    question: 'Is it safe for my account?',
    answer: '100% safe. We use organic promotion methods that comply with platform guidelines. Thousands of customers have used our service without any issues.',
  },
  {
    question: 'Can I get a custom package?',
    answer: 'Absolutely! We offer custom packages for any quantity. Just message us on WhatsApp with your requirements and we\'ll provide you with the best price.',
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < count ? 'fill-yellow-400 text-yellow-400' : 'text-cyber-border'}`}
        />
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="section-padding relative z-10">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-xs font-mono text-neon-magenta mb-4">
            <Star className="w-3.5 h-3.5 fill-neon-magenta" />
            10,000+ HAPPY CLIENTS
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3">
            What Our{' '}
            <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="text-cyber-muted text-sm sm:text-base max-w-lg mx-auto">
            Real reviews from real customers across India.
          </p>
        </motion.div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card rounded-2xl p-6 sm:p-7 group"
            >
              <Quote
                className="w-8 h-8 mb-4 opacity-20 group-hover:opacity-40 transition-opacity"
                style={{ color: t.color }}
              />
              <p className="text-sm sm:text-base text-foreground/90 leading-relaxed mb-5">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{
                      background: t.color + '15',
                      color: t.color,
                      border: `1px solid ${t.color}33`,
                    }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="text-xs text-cyber-muted">{t.location}</p>
                  </div>
                </div>
                <div className="text-right">
                  <StarRating count={t.rating} />
                  <p className="text-[10px] text-cyber-muted mt-1">{t.service}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="section-padding relative z-10">
      <div className="max-w-3xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-xs font-mono text-neon-pink mb-4">
            ❓ GOT QUESTIONS?
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3">
            Frequently Asked{' '}
            <span className="gradient-text">Questions</span>
          </h2>
        </motion.div>

        {/* FAQ items */}
        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="glass-card rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between px-5 sm:px-6 py-4 text-left cursor-pointer"
              >
                <span className="text-sm sm:text-base font-medium text-foreground pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 flex-shrink-0 text-neon-green transition-transform duration-300 ${
                    openIndex === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 sm:px-6 pb-4 text-sm text-cyber-muted leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
